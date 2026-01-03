<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'lecturer') {
    sendResponse(false, null, 'Unauthorized');
}

$result = supabaseRequest('GET', '/rest/v1/handouts?lecturer_id=eq.' . $user['id'] . '&select=*,purchases(id,amount)');

if ($result['code'] === 200) {
    $handouts = array_map(function($handout) {
        $salesCount = count($handout['purchases'] ?? []);
        $totalRevenue = array_sum(array_column($handout['purchases'] ?? [], 'amount'));
        
        return [
            'id' => $handout['id'],
            'title' => $handout['title'],
            'courseCode' => $handout['course_code'],
            'department' => $handout['department'],
            'price' => floatval($handout['price']),
            'deadline' => $handout['deadline'],
            'salesCount' => $salesCount,
            'totalRevenue' => $totalRevenue,
            'createdAt' => $handout['created_at']
        ];
    }, $result['data'] ?? []);
    
    sendResponse(true, $handouts);
} else {
    sendResponse(false, null, 'Failed to load handouts');
}
?>

