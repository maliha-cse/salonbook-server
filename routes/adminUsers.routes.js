
import express from "express";
import {
  getAllCustomers,
  blockCustomer,
  unblockCustomer,
} from "../controllers/adminUsers.controller.js";

import {
  verifyUser,
  verifyAdmin,
} from "../middleware/auth.middleware.js";

import { verifyJWT } from "../middleware/jwt.middleware.js";

const router = express.Router();

// Admin-only user management
router.use(verifyUser, verifyJWT, verifyAdmin);

router.get("/", getAllCustomers);
router.patch("/:id/block", blockCustomer);
router.patch("/:id/unblock", unblockCustomer);

export default router;
