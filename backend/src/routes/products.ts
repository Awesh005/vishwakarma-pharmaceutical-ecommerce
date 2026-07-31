import { Router, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyToken, requireAdmin, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/products — public
router.get('/', async (_req, res: Response) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { name: 'asc' } });
    res.json(products.map(p => ({
      ...p,
      gallery: p.gallery ? JSON.parse(p.gallery) : [],
    })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:id — public
router.get('/:id', async (req, res: Response) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (!product) { res.status(404).json({ error: 'Product not found' }); return; }
    res.json({ ...product, gallery: product.gallery ? JSON.parse(product.gallery) : [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /api/products — admin only
router.post('/', verifyToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { gallery, ...data } = req.body;
    const product = await prisma.product.create({
      data: { ...data, gallery: gallery ? JSON.stringify(gallery) : null },
    });
    res.status(201).json({ ...product, gallery: product.gallery ? JSON.parse(product.gallery) : [] });
  } catch (err: any) {
    if (err.code === 'P2002') {
      res.status(400).json({ error: 'Medicine code already exists' });
      return;
    }
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT /api/products/:id — admin only
router.put('/:id', verifyToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { gallery, ...data } = req.body;
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: { ...data, ...(gallery !== undefined ? { gallery: JSON.stringify(gallery) } : {}) },
    });
    res.json({ ...product, gallery: product.gallery ? JSON.parse(product.gallery) : [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE /api/products/:id — admin only
router.delete('/:id', verifyToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
