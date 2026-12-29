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
