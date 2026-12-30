import prisma from '../config/db.js';

export function createUser(userData) {
  return prisma.user.create({
    data: userData,
  });
}

export function findUserByEmail(userEmail) {
  return prisma.user.findUnique({ where: { email: userEmail } });
}

export function findUserById(userId) {
  return prisma.user.findFirst({ where: { id: userId } });
}
