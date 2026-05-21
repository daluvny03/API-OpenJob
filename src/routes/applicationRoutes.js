import { Router } from 'express';
import * as applicationController from '../controller/applicationController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createApplicationSchema,
  updateApplicationSchema,
} from '../validation/applicationValidation.js';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  validate(createApplicationSchema),
  applicationController.createApplication
);

router.get('/', applicationController.getAllApplications);

router.get('/user/:userId', applicationController.getApplicationsByUser);

router.get('/job/:jobId', applicationController.getApplicationsByJob);

router.get('/:id', applicationController.getApplicationById);

router.put(
  '/:id',
  validate(updateApplicationSchema),
  applicationController.updateApplication
);

router.delete('/:id', applicationController.deleteApplication);

export default router;