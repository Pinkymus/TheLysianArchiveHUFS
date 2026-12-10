<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");
header("Cache-Control: no-store");

// Verify that the user is authenticated
if (!isAuthenticated()) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "Login required to view member-only content."
    ]);

    exit;
}

try {
    $db = getDatabase();

    $statement = $db->prepare(
        "SELECT content, updated_at
         FROM member_content
         WHERE id = 1"
    );

    $statement->execute();

    $content = $statement->fetch(PDO::FETCH_ASSOC);

    if (!$content) {
        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "No member content is currently available."
        ]);

        exit;
    }

    echo json_encode([
        "success" => true,
        "content" => $content["content"],
        "updated_at" => $content["updated_at"]
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Unable to retrieve member content."
    ]);
}