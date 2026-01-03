<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Method not allowed');
}

$user = getCurrentUser();

if (!$user || $user['role'] !== 'lecturer') {
    sendResponse(false, null, 'Unauthorized');
}

$handoutId = $_GET['handoutId'] ?? null;

// Build query
$query = '/rest/v1/purchases?lecturer_id=eq.' . $user['id'];
if ($handoutId) {
    $query .= '&handout_id=eq.' . $handoutId;
}
$query .= '&select=*,handouts(title),students(full_name,matric_number)';

$result = supabaseRequest('GET', $query);

if ($result['code'] === 200) {
    $purchases = $result['data'] ?? [];
    
    $totalSales = array_sum(array_column($purchases, 'amount'));
    $totalPurchases = count($purchases);
    $uniqueStudents = count(array_unique(array_column($purchases, 'student_id')));
    
    $purchaseList = array_map(function($purchase) {
        return [
            'id' => $purchase['id'],
            'handoutTitle' => $purchase['handouts']['title'] ?? 'Unknown',
            'studentName' => $purchase['students']['full_name'] ?? 'Unknown',
            'studentMatric' => $purchase['students']['matric_number'] ?? 'N/A',
            'amount' => floatval($purchase['amount']),
            'purchaseDate' => $purchase['created_at']
        ];
    }, $purchases);
    
    sendResponse(true, [
        'totalSales' => $totalSales,
        'totalPurchases' => $totalPurchases,
        'uniqueStudents' => $uniqueStudents,
        'purchases' => $purchaseList
    ]);
} else {
    sendResponse(false, null, 'Failed to load sales data');
}
?>

