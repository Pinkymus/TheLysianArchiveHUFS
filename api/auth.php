<?php

require_once __DIR__ . "/config.php";

session_start();

function getCurrentUser(): ?array {
    // if (DEMO_MODE) {
    //     return [
    //         "id" => 0,
    //         "username" => "TestUser",
    //         "display_name" => "Test User",
    //         "is_demo" => true
    //     ];
    // }

    return $_SESSION["user"] ?? null;
}

function isAuthenticated(): bool {
    return getCurrentUser() !== null;
}

function requireAuthentication(): array {
    $user = getCurrentUser();

    if ($user === null) {
        http_response_code(401);

        echo json_encode([
            "error" => "Authentication required."
        ]);

        exit;
    }

    return $user;
}