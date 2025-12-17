// External Modules:
import { Router } from "express";

// Middlewares
import ValidateMiddleware from "../middlewares/validate.middleware.js";
import EventController from "./../controllers/event.controller.js";
import EventSchema from "../schemas/event.schema.js";

const router = Router();
const { validateRequest } = ValidateMiddleware;

/**
 * @description Get next Event ID
 * @Route [GET]- /api/events/next-event-id
 * @Access protected - []
 * @returns {Object} - Next Event ID.
 */
router.get("/next-event-id", EventController.getNextEventID);

/**
 * @description Find Schedule Conflicts
 * @Route [GET]- /api/events/schedule-conflict
 * @Access protected - []
 * @returns {Array} - Schedule Conflicts.
 */
// router.get(
//   "/schedule-conflict",
//   validateRequest(EventSchema.scheduleConflicts),
//   EventController.scheduleConflicts,
// );

/**
 * @description Delete event By eventID
 * @Route [DELETE]- /api/events/:eventID
 * @Access protected - []
 * @returns {Object} - Deleted Status.
 */
router.delete("/:id", EventController.deleteEvent);

/**
 * @description Retrive Single event Info By eventID
 * @Route [GET]- /api/events/:eventID
 * @Access protected - []
 * @returns {Object} - Single event Object
 */
router.get("/:id", EventController.getSingleEvent);

/**
 * @description Update event By eventID
 * @Route [PUT]- /api/events/:eventID
 * @Access protected - []
 * @returns {Object} - Updated Data.
 */
router.put(
  "/:id",
  validateRequest(EventSchema.update),
  EventController.updateEvent,
);

/**
 * @description Retrive All events
 * @Route [GET]- /api/events
 * @Access protected - []
 * @returns {Array} - All data Array.
 */
router.get(
  "/",
  validateRequest(EventSchema.fetchAll),
  EventController.allEvents,
);

/**
 * @description Create new event
 * @Route [POST]- /api/events
 * @Access protected - []
 * @returns {Object} - Updated event.
 */
router.post(
  "/",
  validateRequest(EventSchema.create),
  EventController.createEvent,
);

// Exports
export default router;
