import express from "express";
import { registerUser } from "../controllers/RegisterData.js";
import { loginUser } from "../controllers/loginUser.js";
import { getPendingUsers, approveUser } from "../controllers/adminController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// ADMIN ROUTES
router.get("/pending-users", getPendingUsers);
router.put("/approve/:id", approveUser);

export default router;