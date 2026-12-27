import { Router } from 'express';
import * as applicationController from '../controllers/application.controller.js';

const applicationRouter = Router();
applicationRouter.get('/', applicationController.getApplications);
applicationRouter.get('/:id', applicationController.getApplicationById);
applicationRouter.post('/', applicationController.createApplication);
applicationRouter.patch('/:id', applicationController.updateApplication);
applicationRouter.delete('/:id', applicationController.deleteApplication);

export default applicationRouter;
