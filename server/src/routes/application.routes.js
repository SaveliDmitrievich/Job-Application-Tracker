import { Router } from 'express';
import * as applicationController from '../controllers/application.controller.js';
import {
  validateBody,
  validateQuery,
} from '../middleware/validate.middleware.js';
import * as applicationSchemas from '../validators/application.validator.js';

const applicationRouter = Router();

applicationRouter.get(
  '/',
  validateQuery(applicationSchemas.getApplicationsFiltersSchema),
  applicationController.getApplications,
);

applicationRouter.get('/:id', applicationController.getApplicationById);

applicationRouter.post(
  '/',
  validateBody(applicationSchemas.createApplicationSchema),
  applicationController.createApplication,
);

applicationRouter.patch(
  '/:id',
  validateBody(applicationSchemas.updateApplicationSchema),
  applicationController.updateApplication,
);

applicationRouter.delete('/:id', applicationController.deleteApplication);

export default applicationRouter;
