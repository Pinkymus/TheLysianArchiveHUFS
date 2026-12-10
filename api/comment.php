<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");

if (!isAuthenticated()) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "You must be logged in to comment."
    ]);

    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$user_id = getCurrentUser()["id"];
$post_id = (int) ($data["post_id"] ?? 0);
$content = trim($data["content"] ?? "");

if ($content === "") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Your comment cannot be empty."
    ]);

    exit;
}

if (strlen($content) > 5000) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Your comment is too long."
    ]);

    exit;
}

try {
    $db = getDatabase();

    // Verify that the parent is an actual post
    $statement = $db->prepare(
        "SELECT EXISTS (
            SELECT 1 FROM posts
            WHERE id = :post_id
            AND parent_id IS NULL
        )"
    );

    $statement->execute([
        "post_id" => $post_id
    ]);

    if (!$statement->fetchColumn()) {
        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "Post not found."
        ]);

        exit;
    }

    // Insert the comment
    $statement = $db->prepare(
        "INSERT INTO posts (user_id, parent_id, content, created_at)
         VALUES (:user_id, :parent_id, :content, UTC_TIMESTAMP(3))"
    );

    $statement->execute([
        "user_id" => $user_id,
        "parent_id" => $post_id,
        "content" => $content
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Comment successfully created.",
        "id" => (int) $db->lastInsertId()
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to submit comment."
    ]);
}