c<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'student') {
    sendResponse(false, null, 'Unauthorized');
}

$result = supabaseRequest('GET', '/rest/v1/purchases?student_id=eq.' . $user['id'] . '&select=*,handouts(title,course_code,file_url),lecturers(full_name)');

if ($result['code'] === 200) {
    $purchases = array_map(function($purchase) {
        return [
            'id' => $purchase['id'],
            'handoutId' => $purchase['handout_id'],
            'handoutTitle' => $purchase['handouts']['title'] ?? 'Unknown',
            'courseCode' => $purchase['handouts']['course_code'] ?? '',
            'lecturerName' => $purchase['lecturers']['full_name'] ?? 'Unknown',
            'amount' => floatval($purchase['amount']),
            'purchaseDate' => $purchase['created_at'],
            'fileUrl' => $purchase['handouts']['file_url'] ?? ''
        ];
    }, $result['data'] ?? []);
    
    sendResponse(true, $purchases);
} else {
    sendResponse(false, null, 'Failed to load purchases');
}
?>

