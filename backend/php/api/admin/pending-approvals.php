<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'admin') {
    sendResponse(false, null, 'Unauthorized');
}

$result = supabaseRequest('GET', '/rest/v1/users?approved=eq.false&select=id,full_name,email,user_type,matric_number,lecturer_id,department,created_at');

if ($result['code'] === 200) {
    $users = array_map(function($user) {
        return [
            'id' => $user['id'],
            'fullName' => $user['full_name'],
            'email' => $user['email'],
            'userType' => $user['user_type'],
            'matricNumber' => $user['matric_number'] ?? null,
            'lecturerId' => $user['lecturer_id'] ?? null,
            'department' => $user['department'] ?? null,
            'createdAt' => $user['created_at']
        ];
    }, $result['data'] ?? []);
    
    sendResponse(true, $users);
} else {
    sendResponse(false, null, 'Failed to load pending approvals');
}
?>

