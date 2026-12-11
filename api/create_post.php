<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");

if (!isAuthenticated()) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "You must be logged in to create a post."
    ]);

    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$user_id = getCurrentUser()["id"];

$title = trim($data["title"] ?? "");
$content = trim($data["content"] ?? "");
$img = trim($data["img"] ?? "");

// Validate title
if ($title === "" || strlen($title) > 255) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Post title must be between 1 and 255 characters."
    ]);

    exit;
}

// Validate content
if ($content === "" || strlen($content) > 10000) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Post content must be between 1 and 10000 characters."
    ]);

    exit;
}

// Validate optional image URL
if ($img !== "" && (
    !filter_var($img, FILTER_VALIDATE_URL) ||
    !in_array(parse_url($img, PHP_URL_SCHEME), ["http", "https"]) ||
    preg_match('/[\s\'"<>\\\\]/u', $img)
)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Please provide a valid HTTP or HTTPS image URL."
    ]);

    exit;
}

// Normalize line endings for paragraph separation
$content = str_replace(["\r\n", "\r"], "\n", $content);

try {
    $db = getDatabase();

    $statement = $db->prepare(
        "INSERT INTO posts (
            user_id,
            parent_id,
            title,
            content,
            img,
            likes,
            created_at
        )
        VALUES (
            :user_id,
            NULL,
            :title,
            :content,
            :img,
            0,
            UTC_TIMESTAMP(3)
        )"
    );

    $statement->execute([
        "user_id" => $user_id,
        "title" => $title,
        "content" => $content,
        "img" => $img === "" ? null : $img
    ]);

    http_response_code(201);

    echo json_encode([
        "success" => true,
        "message" => "Post successfully published.",
        "id" => (int) $db->lastInsertId()
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to publish post."
    ]);
}