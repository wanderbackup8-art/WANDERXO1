import express from "express";
import {
  getHiddenTrips,
  hideTrip,
  restoreTrip,
} from "../controllers/hiddenTrips.controller.js";

const router = express.Router();

// Password middleware — checks x-section-password header
const checkPassword = (req, res, next) => {
  const SECTION_PASSWORD = "654321";
  const provided = req.headers["x-section-password"];
  if (provided !== SECTION_PASSWORD) {
    return res.status(401).json({ success: false, message: "Unauthorized: wrong section password" });
  }
  next();
};

// PUBLIC — GroupTrip page needs to know which trips are hidden
router.get("/", getHiddenTrips);

// PROTECTED — Only admin with correct password can hide/restore
router.post("/", checkPassword, hideTrip);
router.delete("/:page", checkPassword, restoreTrip);

export default router;
