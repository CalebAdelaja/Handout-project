<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'admin') {
    sendResponse(false, null, 'Unauthorized');
}

// Get recent activity from various sources
$activities = [];

// Recent registrations
$usersResult = supabaseRequest('GET', '/rest/v1/users?order=created_at.desc&limit=5&select=full_name,user_type,created_at');
if ($usersResult['code'] === 200) {
    foreach ($usersResult['data'] ?? [] as $user) {
        $activities[] = [
            'type' => 'Registration',
            'description' => $user['full_name'] . ' registered as ' . $user['user_type'],
            'date' => $user['created_at']
        ];
    }
}

// Recent purchases
$purchasesResult = supabaseRequest('GET', '/rest/v1/purchases?order=created_at.desc&limit=5&select=amount,created_at');
if ($purchasesResult['code'] === 200) {
    foreach ($purchasesResult['data'] ?? [] as $purchase) {
        $activities[] = [
            'type' => 'Purchase',
            'description' => 'New purchase: ' . formatCurrency($purchase['amount']),
            'date' => $purchase['created_at']
        ];
    }
}

// Sort by date
usort($activities, fn($a, $b) => strtotime($b['date']) - strtotime($a['date']));

sendResponse(true, array_slice($activities, 0, 10));
?>

