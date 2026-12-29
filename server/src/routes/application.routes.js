import { Router } from 'express';
import * as applicationController from '../controllers/application.controller.js';
import { validateBody } from '../middleware/validate.middleware.js';
import {
  createApplicationSchema,
  updateApplicationSchema,
} from '../validators/application.validator.js';

const applicationRouter = Router();
applicationRouter.get('/', applicationController.getApplications);
applicationRouter.get('/:id', applicationController.getApplicationById);
applicationRouter.post(
  '/',
  validateBody(createApplicationSchema),
  applicationController.createApplication,
);
applicationRouter.patch(
  '/:id',
  validateBody(updateApplicationSchema),
  applicationController.updateApplication,
);
applicationRouter.delete('/:id', applicationController.deleteApplication);

export default applicationRouter;
