<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$handoutId = $_GET['id'] ?? '';
$user = getCurrentUser();

if (empty($handoutId)) {
    sendResponse(false, null, 'Handout ID is required');
}

if (!$user) {
    sendResponse(false, null, 'Authentication required');
}

// Verify purchase
$purchaseResult = supabaseRequest('GET', '/rest/v1/purchases?handout_id=eq.' . $handoutId . '&student_id=eq.' . $user['id']);

if ($purchaseResult['code'] !== 200 || empty($purchaseResult['data'])) {
    sendResponse(false, null, 'You must purchase this handout before downloading');
}

// Get handout file URL
$handoutResult = supabaseRequest('GET', '/rest/v1/handouts?id=eq.' . $handoutId);

if ($handoutResult['code'] === 200 && !empty($handoutResult['data'])) {
    $handout = $handoutResult['data'][0];
    
    sendResponse(true, [
        'downloadUrl' => $handout['file_url'],
        'fileName' => $handout['title'] . '.' . $handout['file_type']
    ]);
} else {
    sendResponse(false, null, 'Handout not found');
}
?>

