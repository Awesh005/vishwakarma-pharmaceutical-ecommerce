import { Router, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyToken, requireAdmin, AuthRequest } from '../middleware/auth.js';

const router = Router();

const formatOrder = (order: any) => ({
  id: order.id,
  orderNumber: order.orderNumber,
  customerId: order.customerId,
  items: order.items?.map((item: any) => ({
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  })) || [],
  subtotal: order.subtotal,
  discountRate: order.discountRate,
  total: order.total,
  status: order.status,
  address: order.address,
  notes: order.notes,
  trackingNumber: order.trackingNumber,
  courierName: order.courierName,
  shippedAt: order.shippedAt?.toISOString() || null,
  deliveredAt: order.deliveredAt?.toISOString() || null,
  estimatedDelivery: order.estimatedDelivery?.toISOString() || null,
  prescriptionId: order.prescription?.id || order.prescriptionId || null,
  createdAt: order.createdAt.toISOString(),
  updatedAt: order.updatedAt.toISOString(),
});

// GET /api/orders — admin: all orders, customer: own orders
router.get('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const where = req.userRole === 'admin' ? {} : { customerId: req.userId };
    const orders = await prisma.order.findMany({
      where,
      include: { items: true, prescription: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders.map(formatOrder));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET /api/orders/:id
router.get('/:id', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: { items: true, prescription: true },
    });
    if (!order) { res.status(404).json({ error: 'Order not found' }); return; }
    if (req.userRole !== 'admin' && order.customerId !== req.userId) {
      res.status(403).json({ error: 'Access denied' }); return;
    }
    res.json(formatOrder(order));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// POST /api/orders — create order from cart
router.post('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { items, subtotal, discountRate, total, address, notes, requiresPrescription } = req.body;

    const orderNumber = `VPC-${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`;
    const status = requiresPrescription ? 'Pending Prescription' : 'Awaiting Payment';

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: req.userId!,
        subtotal,
        discountRate,
        total,
        status,
        address,
        notes,
        items: {
          create: items.map((item: { productId: string; quantity: number; unitPrice: number }) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
      include: { items: true },
    });

    // Reduce stock for each item
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    res.status(201).json(formatOrder(order));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// PATCH /api/orders/:id — update status / tracking (admin) or cancel (customer)
router.patch('/:id', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findUnique({ where: { id: req.params.id } });
    if (!order) { res.status(404).json({ error: 'Order not found' }); return; }

    // Customers can only cancel their own orders
    if (req.userRole !== 'admin') {
      if (order.customerId !== req.userId) { res.status(403).json({ error: 'Access denied' }); return; }
      const { status } = req.body;
      if (status !== 'Cancelled') { res.status(403).json({ error: 'Customers can only cancel orders' }); return; }
      if (['Paid', 'Packed', 'Shipped', 'Delivered'].includes(order.status)) {
        res.status(400).json({ error: 'Cannot cancel order at this stage' }); return;
      }
    }

    const updated = await prisma.order.update({
      where: { id: req.params.id },
      data: { ...req.body },
      include: { items: true, prescription: true },
    });
    res.json(formatOrder(updated));
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

export default router;
