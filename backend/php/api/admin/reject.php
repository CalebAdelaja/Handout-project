<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed');
}

$data = json_decode(file_get_contents('php://input'), true);
$user = getCurrentUser();

if (!$user || $user['role'] !== 'admin') {
    sendResponse(false, null, 'Unauthorized');
}

$userId = $data['userId'] ?? '';

if (empty($userId)) {
    sendResponse(false, null, 'User ID is required');
}

// Delete user
$result = supabaseRequest('DELETE', '/rest/v1/users?id=eq.' . $userId);

if ($result['code'] === 200 || $result['code'] === 204) {
    sendResponse(true, null, 'User rejected and removed');
} else {
    sendResponse(false, null, 'Failed to reject user');
}
?>

