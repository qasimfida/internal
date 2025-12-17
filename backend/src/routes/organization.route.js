// External Modules:
import { Router } from "express";

// Middlewares
import ValidateMiddleware from "../middlewares/validate.middleware.js";
import OrganizationController from "./../controllers/organization.controller.js";
import OrganizationSchema from "./../schemas/organization.schema.js";

const router = Router();
const { validateRequest } = ValidateMiddleware;

/**
 * @description Get next Organization ID
 * @Route [GET]- /api/organizations/next-org-id
 * @Access protected - []
 * @returns {Object} - Next Organization ID.
 */
router.get("/next-org-id", OrganizationController.getNextOrgID);

/**
 * @description Delete User By organizationID
 * @Route [DELETE]- /api/organizations/:organizationID
 * @Access protected - [admin]
 * @returns {Object} - Deleted Status.
 */
router.delete("/:id", OrganizationController.deleteOrganization);

/**
 * @description Retrive Single User Info By organizationID
 * @Route [GET]- /api/organizations/:organizationID
 * @Access protected - [admin]
 * @returns {Object} - Single User Object
 */
router.get("/:id", OrganizationController.getSingleOrganization);

/**
 * @description Update user By organizationID
 * @Route [PUT]- /api/organizations/:organizationID
 * @Access protected - [user, admin]
 * @returns {Object} - Updated User.
 */
router.put(
  "/:id",
  validateRequest(OrganizationSchema.update),
  OrganizationController.updateOrganization,
);

/**
 * @description Retrive All Users
 * @Route [GET]- /api/organizations
 * @Access protected - [admin]
 * @returns {Array} - All User Array.
 */
router.get(
  "/",
  validateRequest(OrganizationSchema.fetchAll),
  OrganizationController.allOrganizations,
);

/**
 * @description Create New Organization
 * @Route [POST]- /api/organizations/
 * @Access protected - [user, admin]
 * @returns {Object} - Updated User.
 */
router.post(
  "/",
  validateRequest(OrganizationSchema.create),
  OrganizationController.createOrganization,
);

// Exports
export default router;
