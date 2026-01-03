<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

// Get all approved handouts
$result = supabaseRequest('GET', '/rest/v1/handouts?approved=eq.true&select=*,lecturers(full_name,lecturer_id)');

if ($result['code'] === 200) {
    $handouts = array_map(function($handout) {
        return [
            'id' => $handout['id'],
            'title' => $handout['title'],
            'courseCode' => $handout['course_code'],
            'lecturerName' => $handout['lecturers']['full_name'] ?? 'Unknown',
            'lecturerId' => $handout['lecturer_id'],
            'price' => floatval($handout['price']),
            'deadline' => $handout['deadline'],
            'description' => $handout['description'],
            'fileType' => $handout['file_type'],
            'fileSize' => $handout['file_size'],
            'createdAt' => $handout['created_at']
        ];
    }, $result['data'] ?? []);
    
    sendResponse(true, $handouts);
} else {
    sendResponse(false, null, 'Failed to load handouts');
}
?>

