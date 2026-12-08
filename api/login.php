<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");

function login(string $username, string $password): bool {
    $db = getDatabase();

    $statement = $db->prepare(
        "SELECT id, username, display_name, password_hash
         FROM users
         WHERE username = :username"
    );

    $statement->execute([
        "username" => $username
    ]);

    $user = $statement->fetch();

    if (!$user ||
        !password_verify($password, $user["password_hash"])) {
        return false;
    }

    session_regenerate_id(true);

    $_SESSION["user"] = [
        "id" => $user["id"],
        "username" => $user["username"],
        "display_name" => $user["display_name"],
        "is_demo" => false
    ];

    return true;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

// if (DEMO_MODE) {
//     echo json_encode([
//         "success" => true,
//         "user" => getCurrentUser()
//     ]);

//     exit;
// }

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$username = $data["username"] ?? "";
$password = $data["password"] ?? "";

if (login($username, $password)) {
    echo json_encode([
        "success" => true,
        "user" => getCurrentUser()
    ]);
} else {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "error" => "Invalid username or password."
    ]);
}