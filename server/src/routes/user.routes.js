import * as userController from '../controllers/user.controller.js';
import { Router } from 'express';
import { validateBody } from '../middleware/validate.middleware.js';
import { userSchema } from '../validators/user.validator.js';

const userRouter = Router();

userRouter.post('/', validateBody(userSchema), userController.createUser);

export default userRouter;
