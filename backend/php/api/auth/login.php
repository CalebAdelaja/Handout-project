<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed');
}

$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$userType = $data['userType'] ?? 'student';

if (empty($email) || empty($password)) {
    sendResponse(false, null, 'Email and password are required');
}

// Authenticate with Firebase
// In production, use Firebase Admin SDK for authentication
// For now, this is a placeholder that should be replaced with actual Firebase auth

// Check user in Supabase
$result = supabaseRequest('GET', '/rest/v1/users?email=eq.' . urlencode($email) . '&user_type=eq.' . $userType);

if ($result['code'] !== 200 || empty($result['data'])) {
    sendResponse(false, null, 'Invalid credentials');
}

$user = $result['data'][0];

// Verify password (in production, use password_hash and password_verify)
// For now, this is a placeholder
if (!password_verify($password, $user['password_hash'])) {
    sendResponse(false, null, 'Invalid credentials');
}

// Check if user is approved
if (!$user['approved']) {
    sendResponse(false, null, 'Your account is pending approval');
}

// Generate token (in production, use JWT or Firebase token)
$token = bin2hex(random_bytes(32));

sendResponse(true, [
    'userId' => $user['id'],
    'token' => $token,
    'userType' => $user['user_type'],
    'email' => $user['email'],
    'fullName' => $user['full_name']
], 'Login successful');
?>

