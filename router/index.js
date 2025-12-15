import { Router } from "express";
import userRoutes from "../router/userRouter.js"
const router =Router()

router.use("/api/user",userRoutes)

export default router