import { Router } from 'express';
import * as jobController from '../controller/jobController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import * as bookmarkController from '../controller/bookmarkController.js';
import {
  createJobSchema,
  updateJobSchema,
} from '../validation/jobValidation.js';

const router = Router();

router.get('/', jobController.getAllJobs);
router.get('/company/:companyId', jobController.getJobsByCompany);
router.get('/category/:categoryId', jobController.getJobsByCategory);
router.get('/:id', jobController.getJobById);

router.post(
  '/',
  authMiddleware,
  validate(createJobSchema),
  jobController.createJob
);
router.put(
  '/:id',
  authMiddleware,
  validate(updateJobSchema),
  jobController.updateJob
);
router.delete(
  '/:id',
  authMiddleware,
  jobController.deleteJob
);

router.post(
  '/:jobId/bookmark',
  authMiddleware,
  bookmarkController.createBookmark
);

router.get(
  '/:jobId/bookmark/:id',
  authMiddleware,
  bookmarkController.getBookmarkById
);

router.delete(
  '/:jobId/bookmark',
  authMiddleware,
  bookmarkController.deleteBookmark
);

export default router;