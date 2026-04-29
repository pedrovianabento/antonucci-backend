import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { z } from 'zod';
import { prisma } from '../index';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

const workSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  category: z.enum(['AR', 'LAVADORA', 'SOLAR', 'ELETRICA'])
});

// Get all works (public)
router.get('/', async (req, res) => {
  try {
    const works = await prisma.work.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(works);
  } catch (error) {
    console.error('Get works error:', error);
    res.status(500).json({ error: 'Failed to fetch works' });
  }
});

// Get single work (public)
router.get('/:id', async (req, res) => {
  try {
    const work = await prisma.work.findUnique({
      where: { id: req.params.id }
    });
    
    if (!work) {
      return res.status(404).json({ error: 'Work not found' });
    }
    
    res.json(work);
  } catch (error) {
    console.error('Get work error:', error);
    res.status(500).json({ error: 'Failed to fetch work' });
  }
});

// Create work (protected)
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = workSchema.parse(req.body);
    
    const work = await prisma.work.create({
      data: {
        ...data,
        imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
      }
    });
    
    res.status(201).json(work);
  } catch (error) {
    console.error('Create work error:', error);
    res.status(400).json({ error: 'Failed to create work' });
  }
});

// Update work (protected)
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = workSchema.parse(req.body);
    
    const updateData: any = { ...data };
    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }
    
    const work = await prisma.work.update({
      where: { id: req.params.id },
      data: updateData
    });
    
    res.json(work);
  } catch (error) {
    console.error('Update work error:', error);
    res.status(400).json({ error: 'Failed to update work' });
  }
});

// Delete work (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.work.delete({
      where: { id: req.params.id }
    });
    
    res.json({ message: 'Work deleted' });
  } catch (error) {
    console.error('Delete work error:', error);
    res.status(400).json({ error: 'Failed to delete work' });
  }
});

export default router;
