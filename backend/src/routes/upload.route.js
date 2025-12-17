// External Modules:
import { Router } from "express";

// Middlewares
import UploadController from "../controllers/upload.controller.js";
import ValidateMiddleware from "../middlewares/validate.middleware.js";
import UploadSchema from "../schemas/upload.schema.js";

const router = Router();
const { validateRequest } = ValidateMiddleware;

/**
 * @description Delete Objec on AWS using Key
 * @Route [DELETE]- /api/uploads/delete-file
 * @Access protected - []
 * @returns {Object} - Deleted Status.
 */
router.delete(
  "/delete-file",
  validateRequest(UploadSchema.deleteFile),
  UploadController.deleteFile,
);

/**
 * @description Generate Prsigned URL
 * @Route [GET]- /api/venues/:venueID
 * @Access protected - []
 * @returns {Object} - Single Venue Object
 */
router.get(
  "/generate-presigned-url",
  validateRequest(UploadSchema.generatePresignedUrl),
  UploadController.getPresignedUrl,
);

// Exports
export default router;
