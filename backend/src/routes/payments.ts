import { Router, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyToken, AuthRequest } from '../middleware/auth.js';

const router = Router();

// POST /api/payments — record payment for an order
router.post('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { orderId, method, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) { res.status(404).json({ error: 'Order not found' }); return; }
    if (req.userRole !== 'admin' && order.customerId !== req.userId) {
      res.status(403).json({ error: 'Access denied' }); return;
    }

    const isCOD = method === 'Cash';
    const payment = await prisma.payment.create({
      data: {
        orderId,
        amount: order.total,
        method,
        razorpayOrderId: razorpayOrderId || null,
        razorpayPaymentId: razorpayPaymentId || null,
        razorpaySignature: razorpaySignature || null,
        status: isCOD ? 'Pending' : 'Paid',
        paidAt: isCOD ? null : new Date(),
      },
    });

    // Update order status
    await prisma.order.update({
      where: { id: orderId },
      data: { status: isCOD ? 'Approved' : 'Paid' },
    });

    res.status(201).json({
      id: payment.id,
      orderId: payment.orderId,
      amount: payment.amount,
      method: payment.method,
      status: payment.status,
      paidAt: payment.paidAt?.toISOString() || null,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record payment' });
  }
});

// GET /api/payments — admin only
router.get('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const payments = await prisma.payment.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(payments.map(p => ({
      id: p.id,
      orderId: p.orderId,
      amount: p.amount,
      method: p.method,
      status: p.status,
      paidAt: p.paidAt?.toISOString() || null,
    })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

export default router;
