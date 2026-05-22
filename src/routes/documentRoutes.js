import { Router } from 'express';
import * as documentController from '../controller/documentController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', documentController.getAllDocuments);
router.get('/:id', documentController.getDocumentById);
router.get('/:id/download', authMiddleware, documentController.downloadDocument);
router.post(
  '/',
  authMiddleware,
  upload.single('document'),
  documentController.uploadDocument
);

router.delete(
  '/:id',
  authMiddleware,
  documentController.deleteDocument
);
export default router;