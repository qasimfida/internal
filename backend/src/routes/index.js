import { Router } from "express";
import AuthRoutes from "./auth.route.js";
import UserRoutes from "./user.route.js";
import OrganizationsRoutes from "./organization.route.js";
import VenuesRoutes from "./venue.route.js";
import UploadRoutes from "./upload.route.js";
import EventRoutes from "./event.route.js";

// Middleware
import AuthMiddleware from "../middlewares/auth.middlewares.js";

const router = Router();

//Health Checker
router.use("/health", (_, res) => res.status(200).json({ status: "ok" }));

// Application Routes
router.use("/api/v1/auth", AuthRoutes);
router.use("/api/v1/users", AuthMiddleware.authenticate, UserRoutes);
router.use(
  "/api/v1/organizations",
  AuthMiddleware.authenticate,
  OrganizationsRoutes,
);
router.use("/api/v1/venues", AuthMiddleware.authenticate, VenuesRoutes);
router.use("/api/v1/uploads", AuthMiddleware.authenticate, UploadRoutes);
router.use("/api/v1/events", AuthMiddleware.authenticate, EventRoutes);

// Module Exports
export default router;
