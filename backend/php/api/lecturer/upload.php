<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'lecturer') {
    sendResponse(false, null, 'Unauthorized');
}

if (!isset($_FILES['file']) || !isset($_POST['title']) || !isset($_POST['price'])) {
    sendResponse(false, null, 'Missing required fields');
}

$file = $_FILES['file'];
$validation = validateFile($file);

if (!$validation['valid']) {
    sendResponse(false, null, $validation['error']);
}

// Generate unique filename
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$filename = uniqid() . '_' . time() . '.' . $ext;
$filepath = UPLOAD_DIR . $filename;

// Move uploaded file
if (!move_uploaded_file($file['tmp_name'], $filepath)) {
    sendResponse(false, null, 'Failed to upload file');
}

// Get file URL (in production, upload to cloud storage)
$fileUrl = '/backend/uploads/' . $filename;

// Save handout to database
$handoutData = [
    'title' => $_POST['title'],
    'course_code' => $_POST['courseCode'] ?? '',
    'department' => $_POST['department'] ?? '',
    'description' => $_POST['description'] ?? '',
    'price' => floatval($_POST['price']),
    'deadline' => !empty($_POST['deadline']) ? $_POST['deadline'] : null,
    'lecturer_id' => $user['id'],
    'file_url' => $fileUrl,
    'file_type' => $ext,
    'file_size' => $file['size'],
    'approved' => true, // Auto-approve for now, can be changed to require admin approval
    'created_at' => date('Y-m-d H:i:s')
];

$result = supabaseRequest('POST', '/rest/v1/handouts', $handoutData);

if ($result['code'] === 201 || $result['code'] === 200) {
    sendResponse(true, [
        'handoutId' => $result['data'][0]['id'] ?? null
    ], 'Handout uploaded successfully');
} else {
    // Delete uploaded file if database save fails
    unlink($filepath);
    sendResponse(false, null, 'Failed to save handout');
}
?>

