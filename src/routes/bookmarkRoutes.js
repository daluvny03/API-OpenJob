import { Router } from 'express';
import * as bookmarkController from '../controller/bookmarkController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authMiddleware, bookmarkController.getAllBookmarks);

export default router;