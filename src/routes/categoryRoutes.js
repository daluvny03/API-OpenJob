import { Router } from 'express';
import * as categoryController from '../controller/categoryController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createCategorySchema,
  updateCategorySchema,
} from '../validation/categoryValidation.js';

const router = Router();

router.get('/', categoryController.getAllCategories);

router.get('/:id', categoryController.getCategoryById);

router.post(
  '/',
  authMiddleware,
  validate(createCategorySchema),
  categoryController.createCategory
);

router.put(
  '/:id',
  authMiddleware,
  validate(updateCategorySchema),
  categoryController.updateCategory
);

router.delete(
  '/:id',
  authMiddleware,
  categoryController.deleteCategory
);

export default router;