import * as applicationService from '../services/application.service.js';

export async function getApplications(req, res) {
  const userId = req.query.userId;
  const applications = await applicationService.getApplications(userId);
  res.json(applications);
}

export async function getApplicationById(req, res) {
  const userId = req.query.userId;
  const applicationId = req.params.id;

  const application = await applicationService.getApplicationById(
    userId,
    applicationId,
  );

  if (!application) {
    return res.status(404).json({
      message: 'Application not found',
    });
  }

  res.json(application);
}

export async function createApplication(req, res) {
  const userId = req.query.userId;
  const applicationData = req.body;

  const application = await applicationService.createApplication(
    userId,
    applicationData,
  );

  res.status(201).json(application);
}

export async function updateApplication(req, res) {
  const userId = req.query.userId;
  const applicationId = req.params.id;
  const applicationData = req.body;

  const application = await applicationService.updateApplication(
    userId,
    applicationId,
    applicationData,
  );

  res.status(200).json(application);
}

export async function deleteApplication(req, res) {
  const userId = req.query.userId;
  const applicationId = req.params.id;

  const application = await applicationService.deleteApplication(
    userId,
    applicationId,
  );

  res.status(200).json(application);
}
