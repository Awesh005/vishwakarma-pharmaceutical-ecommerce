import { Router, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyToken, requireAdmin, AuthRequest } from '../middleware/auth.js';

const router = Router();

// POST /api/prescriptions — attach prescription to order
router.post('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { orderId, fileName, imageUrl } = req.body;

    // Verify the order belongs to this user
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) { res.status(404).json({ error: 'Order not found' }); return; }
    if (req.userRole !== 'admin' && order.customerId !== req.userId) {
      res.status(403).json({ error: 'Access denied' }); return;
    }

    const prescription = await prisma.prescription.create({
      data: { orderId, fileName, imageUrl, status: 'Pending Approval' },
    });

    // Update order status
    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'Pending Approval', prescriptionId: prescription.id },
    });

    res.status(201).json({
      id: prescription.id,
      orderId: prescription.orderId,
      fileName: prescription.fileName,
      imageUrl: prescription.imageUrl,
      status: prescription.status,
      uploadedAt: prescription.uploadedAt.toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to upload prescription' });
  }
});

// GET /api/prescriptions — admin: all, customer: own
router.get('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const prescriptions = await prisma.prescription.findMany({
      include: { order: true },
      orderBy: { uploadedAt: 'desc' },
    });

    const result = req.userRole === 'admin'
      ? prescriptions
      : prescriptions.filter(p => p.order.customerId === req.userId);

    res.json(result.map(p => ({
      id: p.id,
      orderId: p.orderId,
      fileName: p.fileName,
      imageUrl: p.imageUrl,
      status: p.status,
      uploadedAt: p.uploadedAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch prescriptions' });
  }
});

// PATCH /api/prescriptions/:id/review — admin only
router.patch('/:id/review', verifyToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body; // 'Approved' | 'Rejected'
    if (!['Approved', 'Rejected'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' }); return;
    }

    const prescription = await prisma.prescription.update({
      where: { id: req.params.id },
      data: { status },
    });

    // Update order status accordingly
    await prisma.order.update({
      where: { id: prescription.orderId },
      data: { status: status === 'Approved' ? 'Approved' : 'Cancelled' },
    });

    res.json({ id: prescription.id, status: prescription.status });
  } catch (err) {
    res.status(500).json({ error: 'Failed to review prescription' });
  }
});

export default router;
