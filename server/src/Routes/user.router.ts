// user.router.ts
import express, { Router } from 'express';

const userRouter: Router = express.Router();

userRouter.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the /user route!' });
});

export default userRouter;