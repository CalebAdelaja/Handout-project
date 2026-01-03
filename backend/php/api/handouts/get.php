<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$handoutId = $_GET['id'] ?? '';

if (empty($handoutId)) {
    sendResponse(false, null, 'Handout ID is required');
}

$result = supabaseRequest('GET', '/rest/v1/handouts?id=eq.' . $handoutId . '&select=*,lecturers(full_name,lecturer_id,department)');

if ($result['code'] === 200 && !empty($result['data'])) {
    $handout = $result['data'][0];
    
    sendResponse(true, [
        'id' => $handout['id'],
        'title' => $handout['title'],
        'courseCode' => $handout['course_code'],
        'lecturerName' => $handout['lecturers']['full_name'] ?? 'Unknown',
        'lecturerId' => $handout['lecturer_id'],
        'department' => $handout['lecturers']['department'] ?? '',
        'price' => floatval($handout['price']),
        'deadline' => $handout['deadline'],
        'description' => $handout['description'],
        'fileType' => $handout['file_type'],
        'fileSize' => $handout['file_size'],
        'fileUrl' => $handout['file_url'],
        'createdAt' => $handout['created_at']
    ]);
} else {
    sendResponse(false, null, 'Handout not found');
}
?>

