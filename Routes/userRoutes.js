import express from "express";
import { signupUser, getSingleUser } from "../controllers/userController.js";

const router = express.Router();

router.post("/signup", signupUser);
router.get("/user", getSingleUser);

export default router;