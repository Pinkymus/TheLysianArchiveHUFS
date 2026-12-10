<?php

require_once __DIR__ . "/auth.php";
require_once __DIR__ . "/database.php";

header("Content-Type: application/json");

function register(
    string $username,
    string $password,
    string $password_again
): array {
    $username = trim($username);

    // Validate the input
    if (empty($username)) {
        return [
            "success" => false,
            "message" => "Username is required."
        ];
    }

    if ($password === "") {
        return [
            "success" => false,
            "message" => "Password is required."
        ];
    }

    if ($password !== $password_again) {
        return [
            "success" => false,
            "message" => "Passwords do not match."
        ];
    }

    if (strlen($password) < 8) {
        return [
            "success" => false,
            "message" => "Password must be at least 8 characters."
        ];
    }

    $db = getDatabase();

    // Check whether the username is already taken
    $statement = $db->prepare(
        "SELECT EXISTS (
            SELECT 1
            FROM users
            WHERE username = :username
        )"
    );

    $statement->execute([
        "username" => $username
    ]);

    $username_taken = (bool) $statement->fetchColumn();

    if ($username_taken) {
        return [
            "success" => false,
            "message" => "Username is already taken."
        ];
    }

    // Create the user
    $statement = $db->prepare(
        "INSERT INTO users (username, display_name, password_hash)
        VALUES (:username, :display_name, :password_hash)"
    );

    $statement->execute([
        "username" => $username,
        "display_name" => $username,
        "password_hash" => password_hash($password, PASSWORD_DEFAULT)
    ]);

    return [
        "success" => true,
        "message" => "Account successfully created."
    ];
}

$data = json_decode(file_get_contents("php://input"), true);

$result = register(
    $data["username"] ?? "",
    $data["password"] ?? "",
    $data["password_again"] ?? ""
);

echo json_encode($result);