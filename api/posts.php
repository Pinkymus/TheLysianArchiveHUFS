<?php

require_once __DIR__ . "/database.php";
require_once __DIR__ . "/auth.php";

header("Content-Type: application/json");
header("Cache-Control: no-store");

// Retrieve the actual user ID.
// Unauthenticated users will have a null user ID.
$user_id =  getCurrentUser()["id"] ?? null;

try {
    $db = getDatabase();

    $statement = $db->prepare(
        "SELECT
            posts.id,
            posts.parent_id,
            posts.title,
            users.display_name AS poster,
            posts.content,
            posts.img,
            posts.likes,
            posts.created_at,

            EXISTS (
                SELECT 1 FROM post_likes
                WHERE post_likes.post_id = posts.id
                AND post_likes.user_id = :user_id
            ) AS liked

        FROM posts
        JOIN users ON posts.user_id = users.id
        ORDER BY posts.created_at ASC, posts.id ASC"
    );

    $statement->bindValue(
        ":user_id",
        $user_id,
        $user_id === null ? PDO::PARAM_NULL : PDO::PARAM_INT
    );

    $statement->execute();

    $rows = $statement->fetchAll(PDO::FETCH_ASSOC);

    $posts = [];

    // First get the actual posts
    foreach ($rows as $row) {
        if ($row["parent_id"] !== null) {
            continue;
        }

        $posts[$row["id"]] = [
            "id" => (int) $row["id"],
            "title" => $row["title"],
            "poster" => $row["poster"],
            "content" => explode("\n\n", $row["content"]),
            "img" => $row["img"] ?? "",
            "likes" => (int) $row["likes"],
            "date" => str_replace(" ", "T", $row["created_at"]) . "Z",
            "comments" => [],
            "liked" => (bool) $row["liked"],
        ];
    }

    // Attach comments to their respective posts
    foreach ($rows as $row) {
        $parent_id = $row["parent_id"];

        if ($parent_id === null || !isset($posts[$parent_id])) {
            continue;
        }

        $posts[$parent_id]["comments"][] = [
            "id" => (int) $row["id"],
            "poster" => $row["poster"],
            "content" => $row["content"],
            "likes" => (int) $row["likes"],
            "date" => str_replace(" ", "T", $row["created_at"]) . "Z",
            "liked" => (bool) $row["liked"],
        ];
    }

    echo json_encode([
        "posts" => array_values(array_reverse($posts, true))
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to retrieve forum posts."
    ]);
}