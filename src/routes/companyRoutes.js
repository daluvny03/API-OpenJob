import { Router } from 'express';
import * as companyController from '../controller/companyController.js';
import validate from '../middleware/validateMiddleware.js';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createCompanySchema,
  updateCompanySchema,
} from '../validation/companyValidation.js';

const router = Router();

router.get('/', companyController.getAllCompanies);

router.get('/:id', companyController.getCompanyById);

router.post(
  '/',
  authMiddleware,
  validate(createCompanySchema),
  companyController.createCompany
);

router.put(
  '/:id',
  authMiddleware,
  validate(updateCompanySchema),
  companyController.updateCompany
);

router.delete(
  '/:id',
  authMiddleware,
  companyController.deleteCompany
);

export default router;