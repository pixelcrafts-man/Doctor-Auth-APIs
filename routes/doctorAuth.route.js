import express from "express";
import { doctorController } from "../controllers/doctorAuth.controller.js";

const router = express.Router();

router.post("/register", doctorController.register);
router.post("/login", doctorController.login);

// Dropdown list
router.get("/specialties", doctorController.getSpecialties);

router.get("/all", doctorController.getAllDoctors);


export default router;
