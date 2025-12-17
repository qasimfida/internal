// External Modules:
import { Router } from "express";

// Middlewares
import ValidateMiddleware from "../middlewares/validate.middleware.js";
import VenueController from "./../controllers/venue.controller.js";
import VenueSchema from "./../schemas/venue.schema.js";

const router = Router();
const { validateRequest } = ValidateMiddleware;

/**
 * @description Delete Venue By venueID
 * @Route [DELETE]- /api/venues/:venueID
 * @Access protected - []
 * @returns {Object} - Deleted Status.
 */
router.delete("/:id", VenueController.deleteVenue);

/**
 * @description Retrive Single Venue Info By venueID
 * @Route [GET]- /api/venues/:venueID
 * @Access protected - []
 * @returns {Object} - Single Venue Object
 */
router.get("/:id", VenueController.getSingleVenue);

/**
 * @description Update Venue By venueID
 * @Route [PUT]- /api/venues/:venueID
 * @Access protected - []
 * @returns {Object} - Updated User.
 */
router.put(
  "/:id",
  validateRequest(VenueSchema.update),
  VenueController.updateVenue,
);

/**
 * @description Retrive All Venue
 * @Route [GET]- /api/venues
 * @Access protected - []
 * @returns {Array} - All User Array.
 */
router.get(
  "/",
  validateRequest(VenueSchema.fetchAll),
  VenueController.allVenues,
);

/**
 * @description Create New Venue
 * @Route [POST]- /api/venues
 * @Access protected - []
 * @returns {Object} - Updated Venue.
 */
router.post(
  "/",
  validateRequest(VenueSchema.create),
  VenueController.createVenue,
);

// Exports
export default router;
