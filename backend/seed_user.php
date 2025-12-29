<?php
require 'db.php';

try {
    // Check if user exists
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute(['user@example.com']);
    $user = $stmt->fetch();

    if ($user) {
        echo "User already exists.\n";
    } else {
        // Insert demo user
        // Password is 'password123'
        $passwordHash = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
        $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        $stmt->execute(['demo_user', 'user@example.com', $passwordHash]);
        echo "Demo user created successfully.\n";
    }
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
