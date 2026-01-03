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

$result = supabaseRequest('PATCH', '/rest/v1/users?id=eq.' . $userId, ['approved' => true]);

if ($result['code'] === 200 || $result['code'] === 204) {
    sendResponse(true, null, 'User approved successfully');
} else {
    sendResponse(false, null, 'Failed to approve user');
}
?>

