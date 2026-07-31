import { Router, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyToken, requireAdmin, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/customers — admin only
router.get('/', verifyToken, requireAdmin, async (_req: AuthRequest, res: Response) => {
  try {
    const customers = await prisma.customer.findMany({ orderBy: { joinedAt: 'desc' } });
    res.json(customers.map(c => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      address: c.address,
      role: c.role,
      joinedAt: c.joinedAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

export default router;
