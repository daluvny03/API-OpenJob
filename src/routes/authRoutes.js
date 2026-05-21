import { Router } from 'express';
import * as authController from '../controller/authController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  loginSchema,
  refreshTokenSchema,
  deleteAuthSchema,
} from '../validation/authValidation.js';

const router = Router();

router.post('/', validate(loginSchema), authController.login);

router.put('/', validate(refreshTokenSchema), authController.refresh);

router.delete('/', validate(deleteAuthSchema), authMiddleware, authController.logout);

export default router;