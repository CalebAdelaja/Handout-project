<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'lecturer') {
    sendResponse(false, null, 'Unauthorized');
}

// Get handouts count
$handoutsResult = supabaseRequest('GET', '/rest/v1/handouts?lecturer_id=eq.' . $user['id'] . '&select=id');
$totalHandouts = count($handoutsResult['data'] ?? []);

// Get sales data
$salesResult = supabaseRequest('GET', '/rest/v1/purchases?lecturer_id=eq.' . $user['id'] . '&select=amount,student_id');
$purchases = $salesResult['data'] ?? [];
$totalSales = array_sum(array_column($purchases, 'amount'));
$totalStudents = count(array_unique(array_column($purchases, 'student_id')));

sendResponse(true, [
    'totalHandouts' => $totalHandouts,
    'totalSales' => $totalSales,
    'totalStudents' => $totalStudents
]);
?>

