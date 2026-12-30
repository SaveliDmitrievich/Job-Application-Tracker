import * as userService from '../services/user.service.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError.js';
import { use } from 'react';

function getSafeUser(user) {
  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}

export async function createUser(req, res) {
  const passwordHash = await bcrypt.hash(req.body.password, 10);

  const user = await userService.createUser({
    email: req.body.email,
    passwordHash,
  });

  res.status(201).json({ user: getSafeUser(user) });
}

export async function loginUser(req, res) {
  const user = await userService.findUserByEmail(req.body.email);

  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isPasswordValid = await bcrypt.compare(
    req.body.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 1000,
  });

  res.status(200).json({ user: getSafeUser(user) });
}

export function logoutUser(req, res) {
  res.clearCookie('token');
  res.sendStatus(204);
}

export async function getCurrentUser(req, res) {
  const user = await userService.findUserById(req.user.id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.status(200).json({ user: getSafeUser(user) });
}
