import { Router } from "express";
import { router as userRouter } from './user.js'

export const router = Router()

router.use(userRouter)