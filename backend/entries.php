<?php
// backend/entries.php
require 'cors.php';
require 'db.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

// For simplicity, we pass user_id as a query param or inside body. 
// REAL WORLD: Use Session or JWT from Headers.
$userId = $_GET['user_id'] ?? null;

if (!$userId && $method !== 'OPTIONS') {
    http_response_code(401); 
    echo json_encode(['error' => 'Unauthorized: User ID required']);
    exit;
}

if ($method === 'GET') {
    if (isset($_GET['id'])) {
        // Get single entry
        $stmt = $pdo->prepare("SELECT * FROM diary_entries WHERE id = ? AND user_id = ?");
        $stmt->execute([$_GET['id'], $userId]);
        $entry = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode($entry ? $entry : null);
    } else {
        // List entries
        $stmt = $pdo->prepare("SELECT * FROM diary_entries WHERE user_id = ? ORDER BY entry_date DESC, created_at DESC");
        $stmt->execute([$userId]);
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
} elseif ($method === 'POST') {
    $input = file_get_contents("php://input");
    $data = json_decode($input, true);
    
    $title = $data['title'] ?? '';
    $content = $data['content'] ?? '';
    $mood = $data['mood'] ?? 'neutral';
    $weather = $data['weather'] ?? '';
    // If date is not provided, default to today
    $entry_date = $data['entry_date'] ?? date('Y-m-d');
    
    // Update logic if ID is present
    if (isset($data['id'])) {
        $stmt = $pdo->prepare("
            UPDATE diary_entries 
            SET title=?, content=?, mood=?, weather=?, entry_date=?, updated_at=NOW() 
            WHERE id=? AND user_id=?
        ");
        $result = $stmt->execute([$title, $content, $mood, $weather, $entry_date, $data['id'], $userId]);
        echo json_encode(['success' => $result]);
    } else {
        // Create logic
        $stmt = $pdo->prepare("
            INSERT INTO diary_entries (user_id, title, content, mood, weather, entry_date) 
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $result = $stmt->execute([$userId, $title, $content, $mood, $weather, $entry_date]);
        echo json_encode(['success' => $result, 'id' => $pdo->lastInsertId()]);
    }

} elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if ($id) {
        $stmt = $pdo->prepare("DELETE FROM diary_entries WHERE id = ? AND user_id = ?");
        $result = $stmt->execute([$id, $userId]);
        echo json_encode(['success' => $result]);
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Missing ID for delete']);
    }
}
?>
