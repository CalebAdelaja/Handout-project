const { getSupabaseClient } = require('../config/database');
// const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const processPayment = async (req, res) => {
    try {
        const { handoutId, amount, paymentMethod } = req.body;
        const userId = req.user.id;

        if (!handoutId || !amount || amount <= 0) {
            return res.status(400).json({ success: false, message: 'Invalid payment data' });
        }

        const supabase = getSupabaseClient();

        // Verify handout exists and get price
        const { data: handout, error: handoutError } = await supabase
            .from('handouts')
            .select('*')
            .eq('id', handoutId)
            .single();

        if (handoutError || !handout) {
            return res.status(404).json({ success: false, message: 'Handout not found' });
        }

        if (parseFloat(handout.price) !== parseFloat(amount)) {
            return res.status(400).json({ success: false, message: 'Amount mismatch' });
        }

        // Check if already purchased
        const { data: existingPurchase } = await supabase
            .from('purchases')
            .select('id')
            .eq('handout_id', handoutId)
            .eq('student_id', userId)
            .single();

        if (existingPurchase) {
            return res.status(400).json({ success: false, message: 'You have already purchased this handout' });
        }

        // Process payment (in production, integrate with payment gateway)
        // For demo purposes, we'll simulate successful payment
        // Example with Stripe:
        /*
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Convert to cents
            currency: 'ngn',
            payment_method: paymentMethod,
            confirm: true
        });
        */

        // Create purchase record
        const { data: purchase, error: purchaseError } = await supabase
            .from('purchases')
            .insert([{
                student_id: userId,
                handout_id: handoutId,
                lecturer_id: handout.lecturer_id,
                amount: parseFloat(amount),
                payment_method: paymentMethod || 'card',
                payment_status: 'completed',
                transaction_id: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`,
                created_at: new Date().toISOString()
            }])
            .select()
            .single();

        if (purchaseError) {
            throw purchaseError;
        }

        res.json({
            success: true,
            data: {
                purchaseId: purchase.id,
                transactionId: purchase.transaction_id
            },
            message: 'Payment processed successfully'
        });
    } catch (error) {
        console.error('Process payment error:', error);
        res.status(500).json({ success: false, message: 'Failed to process payment' });
    }
};

module.exports = {
    processPayment
};

