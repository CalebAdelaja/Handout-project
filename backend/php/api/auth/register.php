<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed');
}

$data = json_decode(file_get_contents('php://input'), true);
$fullName = $data['fullName'] ?? '';
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$userType = $data['userType'] ?? 'student';

if (empty($fullName) || empty($email) || empty($password)) {
    sendResponse(false, null, 'All fields are required');
}

if (strlen($password) < 6) {
    sendResponse(false, null, 'Password must be at least 6 characters');
}

// Check if user already exists
$checkResult = supabaseRequest('GET', '/rest/v1/users?email=eq.' . urlencode($email));

if ($checkResult['code'] === 200 && !empty($checkResult['data'])) {
    sendResponse(false, null, 'Email already registered');
}

// Hash password
$passwordHash = password_hash($password, PASSWORD_DEFAULT);

// Prepare user data
$userData = [
    'full_name' => $fullName,
    'email' => $email,
    'password_hash' => $passwordHash,
    'user_type' => $userType,
    'approved' => false, // Requires admin approval
    'created_at' => date('Y-m-d H:i:s')
];

// Add type-specific fields
if ($userType === 'student') {
    $userData['matric_number'] = $data['matricNumber'] ?? '';
    $userData['department'] = $data['department'] ?? '';
} else if ($userType === 'lecturer') {
    $userData['lecturer_id'] = $data['lecturerId'] ?? '';
    $userData['department'] = $data['department'] ?? '';
}

// Create user in Supabase
$result = supabaseRequest('POST', '/rest/v1/users', $userData);

if ($result['code'] === 201 || $result['code'] === 200) {
    // Also create user in Firebase for authentication
    // This should be done using Firebase Admin SDK in production
    
    sendResponse(true, [
        'userId' => $result['data'][0]['id'] ?? null
    ], 'Registration successful. Please wait for admin approval.');
} else {
    sendResponse(false, null, 'Registration failed. Please try again.');
}
?>

