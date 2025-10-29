import express from "express";
import {
  startBrowser,
  stopBrowser,
  cleanProfile,
  getActiveUrl,
} from "../controllers/browserController.js";

const router = express.Router();

router.get("/start", startBrowser);
router.get("/stop", stopBrowser);
router.get("/clean", cleanProfile);
router.get("/active-url", getActiveUrl);

export default router;
