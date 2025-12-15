import { Router } from "express";
import {
  createUser,
  deleteUser,
  getUser,
  upadateUser,
} from "../controller/userController.js";
const router = Router();

router.post("/newuser", createUser);
router.put("/update-user/:id", upadateUser);
router.get("/get-user", getUser);
router.delete("/delete-user/:id", deleteUser);

export default router;
