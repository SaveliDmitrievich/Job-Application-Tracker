import * as userController from '../controllers/user.controller.js';
import { Router } from 'express';
import { validateBody } from '../middleware/validate.middleware.js';
import { userSchema, loginSchema } from '../validators/user.validator.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const userRouter = Router();

userRouter.post('/', validateBody(userSchema), userController.createUser);
userRouter.post('/login', validateBody(loginSchema), userController.loginUser);
userRouter.post('/logout', authMiddleware, userController.logoutUser);
userRouter.get('/me', authMiddleware, userController.getCurrentUser);

export default userRouter;
