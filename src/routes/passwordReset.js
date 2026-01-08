import { Router } from "express";
import {
  requestReset,
  confirmReset,
} from "../controllers/passwordReset.controller.js";

const router = Router();

router.post("/forgot-password", requestReset);
router.post("/reset-password", confirmReset);

export default router;
