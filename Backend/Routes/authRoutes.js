import express from "express";
import { registerUser, loginUser, logoutUser } from "../Controllers/authController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

router.get("/me", authMiddleware(), (req, res) => {
    res.json({ user: req.user });
});


export default router;
