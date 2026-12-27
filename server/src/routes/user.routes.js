import * as userController from '../controllers/user.controller.js';
import { Router } from 'express';

const userRouter = Router();

userRouter.post('/', userController.createUser);

export default userRouter;
