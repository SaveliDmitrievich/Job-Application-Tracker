import { z } from 'zod';

export const createApplicationSchema = z.object({
  company: z.string().min(1).max(50).trim(),
  role: z.string().min(1).max(50).trim(),
  link: z.url().trim().optional(),
  stage: z.enum(['applied', 'interview', 'offer', 'rejected']).optional(),
  notes: z.string().max(1000).nullable().optional(),
});

export const updateApplicationSchema = z
  .strictObject({
    company: z.string().min(1).max(50).trim().optional(),
    role: z.string().min(1).max(50).trim().optional(),
    link: z.url().trim().optional(),
    stage: z.enum(['applied', 'interview', 'offer', 'rejected']).optional(),
    notes: z.string().max(1000).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const getApplicationsFiltersSchema = z.strictObject({
  company: z.string().trim().min(1).max(50).optional(),
  role: z.string().trim().min(1).max(50).optional(),
  stage: z.enum(['applied', 'interview', 'offer', 'rejected']).optional(),
  search: z.string().trim().min(1).max(100).optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  sortBy: z
    .enum(['createdAt', 'updatedAt', 'appliedAt', 'role', 'company'])
    .default('createdAt'),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce
    .number()
    .int()
    .positive()
    .refine((value) => [1, 2, 3, 25, 50, 100].includes(value))
    .default(25),
});
