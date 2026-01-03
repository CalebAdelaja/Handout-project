<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed');
}

$data = json_decode(file_get_contents('php://input'), true);
$user = getCurrentUser();

if (!$user || $user['role'] !== 'student') {
    sendResponse(false, null, 'Unauthorized');
}

$handoutId = $data['handoutId'] ?? '';
$amount = $data['amount'] ?? 0;
$paymentMethod = $data['paymentMethod'] ?? '';

if (empty($handoutId) || $amount <= 0) {
    sendResponse(false, null, 'Invalid payment data');
}

// In production, integrate with actual payment gateway (Stripe, PayPal, Flutterwave, etc.)
// For now, this is a placeholder that simulates payment processing

// Verify handout exists and get price
$handoutResult = supabaseRequest('GET', '/rest/v1/handouts?id=eq.' . $handoutId);

if ($handoutResult['code'] !== 200 || empty($handoutResult['data'])) {
    sendResponse(false, null, 'Handout not found');
}

$handout = $handoutResult['data'][0];

if (floatval($handout['price']) !== floatval($amount)) {
    sendResponse(false, null, 'Amount mismatch');
}

// Check if already purchased
$existingPurchase = supabaseRequest('GET', '/rest/v1/purchases?handout_id=eq.' . $handoutId . '&student_id=eq.' . $user['id']);

if ($existingPurchase['code'] === 200 && !empty($existingPurchase['data'])) {
    sendResponse(false, null, 'You have already purchased this handout');
}

// Process payment (in production, call payment gateway API here)
// For demo purposes, we'll simulate successful payment

// Create purchase record
$purchaseData = [
    'student_id' => $user['id'],
    'handout_id' => $handoutId,
    'lecturer_id' => $handout['lecturer_id'],
    'amount' => $amount,
    'payment_method' => $paymentMethod,
    'payment_status' => 'completed',
    'created_at' => date('Y-m-d H:i:s')
];

$purchaseResult = supabaseRequest('POST', '/rest/v1/purchases', $purchaseData);

if ($purchaseResult['code'] === 201 || $purchaseResult['code'] === 200) {
    sendResponse(true, [
        'purchaseId' => $purchaseResult['data'][0]['id'] ?? null,
        'transactionId' => 'TXN' . time() . rand(1000, 9999)
    ], 'Payment processed successfully');
} else {
    sendResponse(false, null, 'Failed to process payment');
}
?>

