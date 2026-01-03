<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'admin') {
    sendResponse(false, null, 'Unauthorized');
}

// Get user counts
$usersResult = supabaseRequest('GET', '/rest/v1/users?select=user_type,approved');
$users = $usersResult['data'] ?? [];

$totalStudents = count(array_filter($users, fn($u) => $u['user_type'] === 'student'));
$totalLecturers = count(array_filter($users, fn($u) => $u['user_type'] === 'lecturer'));
$pendingApprovals = count(array_filter($users, fn($u) => !($u['approved'] ?? false)));

// Get handouts count
$handoutsResult = supabaseRequest('GET', '/rest/v1/handouts?select=id');
$totalHandouts = count($handoutsResult['data'] ?? []);

sendResponse(true, [
    'totalStudents' => $totalStudents,
    'totalLecturers' => $totalLecturers,
    'pendingApprovals' => $pendingApprovals,
    'totalHandouts' => $totalHandouts
]);
?>

