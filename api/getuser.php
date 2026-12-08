<?php

require_once __DIR__ . "/auth.php";

header("Content-Type: application/json");
header("Cache-Control: no-store");

echo json_encode([
    "authenticated" => isAuthenticated(),
    "user" => getCurrentUser()
]);