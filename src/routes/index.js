import { Router } from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import companyRoutes from './companyRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import jobRoutes from './jobRoutes.js';
import applicationRoutes from './applicationRoutes.js';
import bookmarkRoutes from './bookmarkRoutes.js';
import documentRoutes from './documentRoutes.js';
import profileRoutes from './profileRoutes.js';

const router = Router();

router.use('/authentications', authRoutes);
router.use('/users', userRoutes);
router.use('/companies', companyRoutes);
router.use('/categories', categoryRoutes);
router.use('/jobs', jobRoutes);
router.use('/applications', applicationRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/documents', documentRoutes);
router.use('/profile', profileRoutes);

export default router;