import { array, number, object, string, date } from "yup";
import GlobalConst from "../consts/global.const.js";
import EventConst from "../consts/event.const.js";
const { numberExp, objectIdExp, dateTimeExp } = GlobalConst.regexp;

// Initialize Module
const EventSchema = {};

EventSchema.create = object()
  .shape({
    event_id: string()
      .required("Event ID is required")
      .length(7, "Event ID must be exactly 7 characters long"),
    type: string()
      .required("Event type is required")
      .oneOf(EventConst.types, "Invalid event type"),
    _artists: array().of(string().required("Artist ID is required")),
    title: string()
      .required("Title is required")
      .min(1, "Title must be at least 1 character long")
      .max(50, "Title must be at most 50 characters long"),
    genre: array()
      .of(string().oneOf(EventConst.genres, "Invalid genre"))
      .required("Genre is required"),
    timezone: string()
      .oneOf(Object.values(EventConst.timezones), "Invalid timezone")
      .default(EventConst.timezones.CDT),
    announcement: string().optional(),
    event_on_sale: string().optional(),
    event_off_sale: string().optional(),
    event_start: string().optional(),
    event_end: string().optional(),
    lineup: array()
      .of(
        object().shape({
          _artist_id: string().required("Artist ID is required"),
          start_time: string().required("Start time is required"),
        }),
      )
      .optional(),

    images: array()
      .of(
        object().shape({
          url: string(),
          caption: string(),
          type: string().oneOf(
            Object.values(EventConst.image_types),
            "Invalid image type",
          ),
        }),
      )
      .optional(),
    description: string()
      .min(1, "Description must be at least 1 character long")
      .max(1500, "Description must be at most 1500 characters long")
      .optional(),
    faqs: array()
      .of(
        object().shape({
          question: string().optional(),
          answer: string().optional(),
        }),
      )
      .optional(),
    age_limit: number().min(0, "Age limit must be at least 0").optional(),
    presented_by: string(),
    purchase_confirmation_email: string()
      .min(1, "Purchase confirmation email must be at least 1 character long")
      .max(
        2000,
        "Purchase confirmation email must be at most 2000 characters long",
      )
      .optional(),
    day_of_event_email: string()
      .min(1, "Day of event email must be at least 1 character long")
      .max(2000, "Day of event email must be at most 2000 characters long")
      .optional(),
    event_visibility: string()
      .oneOf(Object.values(EventConst.privacy), "Invalid event visibility")
      .default(EventConst.privacy.PUBLIC)
      .optional(),
    event_status: string()
      .oneOf(Object.values(EventConst.event_status), "Invalid event status")
      .default(EventConst.event_status.DRAFT)
      .optional(),
    ticket_holder_list: array()
      .of(
        object().shape({
          name: string().optional(),
          email: string().email("Invalid email").optional(),
          _ticket_id: string().optional(),
        }),
      )
      .optional(),
    guest_list: array()
      .of(
        object().shape({
          name: string().optional(),
          email: string().email("Invalid email").optional(),
        }),
      )
      .optional(),
    _ticket_tiers: array().of(string()).optional(),
    _venue: string().required("Venue ID is required"),
    _created_by: string().required("Created by user ID is required"),
    _organization: string().required("Organization ID is required"),
  })
  .strict()
  .noUnknown();

EventSchema.update = object()
  .shape({
    type: string().optional().oneOf(EventConst.types, "Invalid event type"),
    _artists: array().of(string().optional()),
    title: string().optional(),
    genre: array().of(
      string().optional().oneOf(EventConst.genres, "Invalid genre"),
    ),
    timezone: string()
      .optional()
      .oneOf(Object.values(EventConst.timezones), "Invalid timezone"),
    announcement: string().optional(),
    event_on_sale: string().optional(),
    event_off_sale: string().optional(),
    event_start: string().optional(),
    event_end: string().optional(),
    lineup: array()
      .of(
        object().shape({
          _artist_id: string().optional(),
          start_time: string().optional(),
        }),
      )
      .optional(),

    images: array()
      .of(
        object().shape({
          url: string().optional(),
          caption: string().optional(),
          type: string()
            .optional()
            .oneOf(Object.values(EventConst.image_types), "Invalid image type"),
        }),
      )
      .optional(),
    description: string()
      .optional()
      .min(1, "Description must be at least 1 character long")
      .max(1500, "Description must be at most 1500 characters long"),
    faqs: array()
      .of(
        object().shape({
          question: string().optional(),
          answer: string().optional(),
        }),
      )
      .optional(),
    age_limit: number().optional().min(0, "Age limit must be at least 0"),
    presented_by: string().optional(),
    purchase_confirmation_email: string()
      .optional()
      .min(1, "Purchase confirmation email must be at least 1 character long")
      .max(
        2000,
        "Purchase confirmation email must be at most 2000 characters long",
      ),
    day_of_event_email: string()
      .optional()
      .min(1, "Day of event email must be at least 1 character long")
      .max(2000, "Day of event email must be at most 2000 characters long"),
    event_visibility: string()
      .optional()
      .oneOf(Object.values(EventConst.privacy), "Invalid event visibility")
      .default(EventConst.privacy.PUBLIC),

    event_status: string()
      .optional()
      .oneOf(Object.values(EventConst.event_status), "Invalid event status")
      .default(EventConst.event_status.DRAFT),

    ticket_holder_list: array()
      .of(
        object().shape({
          name: string().optional(),
          email: string().optional().email("Invalid email"),
          _ticket_id: string().optional(),
        }),
      )
      .optional(),
    guest_list: array()
      .of(
        object().shape({
          name: string().optional(),
          email: string().optional().email("Invalid email"),
        }),
      )
      .optional(),
    _ticket_tiers: array().of(string()).optional(),
    _venue: string().optional(),
    _created_by: string().optional(),
    _organization: string().optional(),
  })
  .strict()
  .noUnknown();

EventSchema.scheduleConflicts = object()
  .shape({
    artistId: string()
      .required("Artist id is required")
      .matches(objectIdExp, "Invalid Artist ID"),
    newEventStart: string()
      .required("New event start time is required")
      .matches(dateTimeExp, "Invalid Event Start Time"),
    newEventEnd: string()
      .required("New event end time is required")
      .matches(dateTimeExp, "Invalid Event End Time"),
  })
  .strict()
  .noUnknown();

EventSchema.fetchAll = object()
  .shape({
    search: string().typeError("Search Value Should Be String"),
    page: string().optional().matches(numberExp, "Invalid Page"),
    limit: string().optional().matches(numberExp, "Invalid limit"),
    sortBy: string()
      .optional()
      .oneOf(EventConst.sortOptions, "Invalid sortBy value"),
    sortOrder: string()
      .optional()
      .oneOf(["asc", "desc"], "Invalid sortOrder value"),

    // Filters
    type: string().optional().oneOf(EventConst.types, "Invalid Type"),
    event_status: string()
      .optional()
      .oneOf(Object.values(EventConst.event_status), "Invalid Event Status"),
    privacy: string()
      .optional()
      .oneOf(Object.values(EventConst.privacy), "Invalid Event Privacy"),
    timezone: string()
      .optional()
      .oneOf(Object.values(EventConst.timezones, "Invalid Timezone")),
    _created_by: string()
      .optional()
      .matches(objectIdExp, "Invalid Created by ID!"),
    _organization: string()
      .optional()
      .matches(objectIdExp, "Invalid organization ID!"),

    // Age Limit Filters (by default, it will be considered as exact match), if you want to use range, use age_limit_gt, age_limit_lt, age_limit_min, age_limit_max
    age_limit: string().optional().matches(numberExp, "Invalid Age Limit"),
    age_limit_gt: string().optional().matches(numberExp, "Invalid Age Limit"),
    age_limit_lt: string().optional().matches(numberExp, "Invalid Age Limit"),
    age_limit_min: string().optional().matches(numberExp, "Invalid Age Limit"),
    age_limit_max: string().optional().matches(numberExp, "Invalid Age Limit"),

    // Date Filters (by default, it will be considered as exact match), if you want to use range, use announcement_gt, announcement_lt, announcement_min, announcement_max
    announcement: string()
      .optional()
      .matches(dateTimeExp, "Invalid Announcement Date"),
    announcement_gt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Announcement Date"),
    announcement_lt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Announcement Date"),
    announcement_min: string()
      .optional()
      .matches(dateTimeExp, "Invalid Announcement Date"),
    announcement_max: string()
      .optional()
      .matches(dateTimeExp, "Invalid Announcement Date"),

    event_start: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event Start Date"),
    event_start_gt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event Start Date"),
    event_start_lt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event Start Date"),
    event_start_min: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event Start Date"),
    event_start_max: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event Start Date"),

    event_end: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event End Date"),
    event_end_gt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event End Date"),
    event_end_lt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event End Date"),
    event_end_min: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event End Date"),
    event_end_max: string()
      .optional()
      .matches(dateTimeExp, "Invalid Event End Date"),

    createdAt: string().optional().matches(dateTimeExp, "Invalid Created Date"),
    createdAt_gt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Created Date"),
    createdAt_lt: string()
      .optional()
      .matches(dateTimeExp, "Invalid Created Date"),
    createdAt_min: string()
      .optional()
      .matches(dateTimeExp, "Invalid Created Date"),
    createdAt_max: string()
      .optional()
      .matches(dateTimeExp, "Invalid Created Date"),
  })
  .strict()
  .noUnknown();

export default EventSchema;
