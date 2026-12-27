import prisma from '../config/db.js';

export function createUser(userData) {
  return prisma.user.create({
    data: userData,
  });
}
