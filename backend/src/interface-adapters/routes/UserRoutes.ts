import { Router, type Router as Routetype } from "express";

import { profileController } from "@/infrastructure/di/contollers";
import { authMiddleware } from "@/infrastructure/di/middlewares";

const userRouter:Routetype = Router();

userRouter.get(
  "/profile",
  authMiddleware.handle,
  profileController.handle
);

export default userRouter;