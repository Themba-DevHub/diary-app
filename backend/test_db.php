<?php
$host = '127.0.0.1';
$db = 'diary_app';
$user = 'root';
$pass = 'root';
$charset = 'utf8mb4';

try {
    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $pdo = new PDO($dsn, $user, $pass);
    echo "Connected successfully with password 'root'";
} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
