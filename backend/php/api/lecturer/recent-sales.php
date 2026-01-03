<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'lecturer') {
    sendResponse(false, null, 'Unauthorized');
}

$result = supabaseRequest('GET', '/rest/v1/purchases?lecturer_id=eq.' . $user['id'] . '&order=created_at.desc&limit=10&select=*,handouts(title,course_code),students(full_name,matric_number)');

if ($result['code'] === 200) {
    $sales = array_map(function($sale) {
        return [
            'handoutTitle' => $sale['handouts']['title'] ?? 'Unknown',
            'courseCode' => $sale['handouts']['course_code'] ?? '',
            'studentName' => $sale['students']['full_name'] ?? 'Unknown',
            'studentMatric' => $sale['students']['matric_number'] ?? 'N/A',
            'amount' => floatval($sale['amount']),
            'purchaseDate' => $sale['created_at']
        ];
    }, $result['data'] ?? []);
    
    sendResponse(true, $sales);
} else {
    sendResponse(false, null, 'Failed to load recent sales');
}
?>

