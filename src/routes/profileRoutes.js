import { Router } from 'express';
import * as userController from '../controller/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', userController.getProfile);

router.get('/applications', userController.getProfileApplications);

router.get('/bookmarks', userController.getProfileBookmarks);

export default router;