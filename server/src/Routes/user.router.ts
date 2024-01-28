import express from 'express';
import { createUser, deleteUser, updateUser, getUserDetails, loginUser, getAllUsers , refreshAccessToken } from '../Controllers/user.controller';
import { authenticateUser } from '../Middleware/auth.middleware';
import { refreshAccessTokenMiddleware } from '../Middleware/refreshToken.middleware';

const userRouter = express.Router();

userRouter.post('/signup', createUser);

userRouter.post('/login', loginUser);

userRouter.post('/refreshAccessToken', refreshAccessTokenMiddleware, refreshAccessToken);

userRouter.use(authenticateUser);

userRouter.get('/getAllUsers', getAllUsers);

userRouter.get('/:id', getUserDetails);

userRouter.delete('/:id', deleteUser);

userRouter.put('/:id', updateUser);

export default userRouter;
