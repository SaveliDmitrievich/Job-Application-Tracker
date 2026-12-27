import * as userService from '../services/user.service.js';
import bcrypt from 'bcryptjs';

export async function createUser(req, res) {
  const passwordHash = await bcrypt.hash(req.body.password, 10);

  const user = await userService.createUser({
    email: req.body.email,
    passwordHash,
  });

  const { passwordHash: _, ...safeUser } = user;
  res.status(201).json(safeUser);
}
