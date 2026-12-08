<?php

require_once __DIR__ . "/auth.php";

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

$_SESSION = [];
session_destroy();

echo json_encode([
    "success" => true
]);