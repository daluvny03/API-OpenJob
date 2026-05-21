import { Router } from 'express';
import * as userController from '../controller/userController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { registerSchema } from '../validation/userValidation.js';

const router = Router();

router.post('/', validate(registerSchema), userController.register);

router.get('/:id', userController.getUserById);

export default router;