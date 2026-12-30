import AppError from '../errors/AppError.js';
import * as applicationService from '../services/application.service.js';

export async function getApplicationStats(req, res) {
  const userId = req.user.id;
  const applicationStats = await applicationService.getApplicationStats(userId);

  res.json(applicationStats);
}

export async function getApplications(req, res) {
  const { stage, role, company, search, sortBy, sortOrder, page, limit } =
    req.validateQuery;

  const filters = {
    ...(stage && { stage }),
    ...(role && { role }),
    ...(company && { company }),
    ...(search && { search }),
    sortBy,
    sortOrder,
    page,
    limit,
  };

  const userId = req.user.id;
  const applications = await applicationService.getApplications(
    userId,
    filters,
  );
  res.json(applications);
}

export async function getApplicationById(req, res) {
  const userId = req.user.id;
  const applicationId = req.params.id;

  const application = await applicationService.getApplicationById(
    userId,
    applicationId,
  );

  if (!application) {
    throw new AppError('Application not found', 404);
  }

  res.json(application);
}

export async function createApplication(req, res) {
  const userId = req.user.id;
  const applicationData = req.body;

  const application = await applicationService.createApplication(
    userId,
    applicationData,
  );

  res.status(201).json(application);
}

export async function updateApplication(req, res) {
  const userId = req.user.id;
  const applicationId = req.params.id;
  const applicationData = req.body;

  const application = await applicationService.updateApplication(
    userId,
    applicationId,
    applicationData,
  );

  res.json(application);
}

export async function deleteApplication(req, res) {
  const userId = req.user.id;
  const applicationId = req.params.id;

  const application = await applicationService.deleteApplication(
    userId,
    applicationId,
  );

  res.json(application);
}
