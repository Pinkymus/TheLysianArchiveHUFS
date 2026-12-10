<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");

if (!isAuthenticated()) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "You must be logged in to like a post."
    ]);

    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$user_id = getCurrentUser()["id"];
$post_id = (int) ($data["post_id"] ?? 0);

$db = getDatabase();

try {
    $db->beginTransaction();

    // Lock the post while updating its likes
    $statement = $db->prepare(
        "SELECT likes FROM posts
         WHERE id = :post_id
         FOR UPDATE"
    );

    $statement->execute([
        "post_id" => $post_id
    ]);

    $likes = $statement->fetchColumn();

    if ($likes === false) {
        $db->rollBack();
        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "Post not found."
        ]);

        exit;
    }

    // Check whether the user already liked it
    $statement = $db->prepare(
        "SELECT EXISTS (
            SELECT 1 FROM post_likes
            WHERE user_id = :user_id
            AND post_id = :post_id
        )"
    );

    $statement->execute([
        "user_id" => $user_id,
        "post_id" => $post_id
    ]);

    $already_liked = (bool) $statement->fetchColumn();

    if ($already_liked) {
        // Remove the like
        $statement = $db->prepare(
            "DELETE FROM post_likes
             WHERE user_id = :user_id
             AND post_id = :post_id"
        );

        $likes--;
    } else {
        // Add the like
        $statement = $db->prepare(
            "INSERT INTO post_likes (user_id, post_id)
             VALUES (:user_id, :post_id)"
        );

        $likes++;
    }

    $statement->execute([
        "user_id" => $user_id,
        "post_id" => $post_id
    ]);

    $statement = $db->prepare(
        "UPDATE posts SET likes = :likes
         WHERE id = :post_id"
    );

    $statement->execute([
        "likes" => $likes,
        "post_id" => $post_id
    ]);

    $db->commit();

    echo json_encode([
        "success" => true,
        "liked" => !$already_liked,
        "likes" => (int) $likes
    ]);

} catch (PDOException $error) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }

    error_log($error->getMessage());

    http_response_code(500);

    $message = "Unable to update likes. {$post_id}";
    echo json_encode([
        "success" => false,
        "message" => $message,
    ]);
}