import prisma from '../config/db.js';

export function getApplicationStats(userId) {
  return prisma.application.groupBy({
    by: ['stage'],
    where: {
      userId,
    },
    _count: {
      _all: true,
    },
  });
}

export function getApplications(userId, filters) {
  const { search, sortBy, sortOrder, page, limit, ...newFilters } = filters;

  return prisma.application.findMany({
    where: {
      userId,
      ...newFilters,
      ...(search && {
        OR: [
          { company: { contains: search, mode: 'insensitive' } },
          { role: { contains: search, mode: 'insensitive' } },
        ],
      }),
    },
    orderBy: [
      {
        [sortBy]: sortOrder,
      },
      {
        id: 'asc',
      },
    ],
    skip: (page - 1) * limit,
    take: limit,
  });
}

export function getApplicationById(userId, applicationId) {
  return prisma.application.findFirst({
    where: { id: applicationId, userId },
  });
}

export function createApplication(userId, applicationData) {
  return prisma.application.create({
    data: {
      ...applicationData,
      userId,
    },
  });
}

export function updateApplication(userId, applicationId, applicationData) {
  return prisma.application.update({
    data: { ...applicationData },
    where: { id: applicationId, userId },
  });
}

export function deleteApplication(userId, applicationId) {
  return prisma.application.delete({
    where: { id: applicationId, userId },
  });
}
