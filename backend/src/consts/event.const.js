// Initialize Module
const EventConst = {};

EventConst.createFields = [
  "event_id",
  "type",
  "_artists",
  "title",
  "genre",
  "venue",
  "timezone",
  "announcement",
  "event_on_sale",
  "event_off_sale",
  "event_start",
  "event_end",
  "lineup",
  "images",
  "description",
  "faqs",
  "age_limit",
  "presented_by",
  "purchase_confirmation_email",
  "day_of_event_email",
  "event_visibility",
  "event_status",
  "ticket_holder_list",
  "guest_list",
  "_ticket_tiers",
  "_created_by",
  "_organization",
];

EventConst.updateFields = [
  "type",
  "_artists",
  "title",
  "genre",
  "venue",
  "timezone",
  "announcement",
  "event_on_sale",
  "event_off_sale",
  "event_start",
  "event_end",
  "lineup",
  "images",
  "description",
  "faqs",
  "age_limit",
  "presented_by",
  "purchase_confirmation_email",
  "day_of_event_email",
  "event_visibility",
  "event_status",
  "ticket_holder_list",
  "guest_list",
  "_ticket_tiers",
  "_created_by",
  "_organization",
];

EventConst.searchOptions = [
  "event_id",
  "type",
  "title",
  "genre",
  "presented_by",
];

EventConst.sortOptions = ["createdAt"];

EventConst.filterOptions = [
  "_created_by",
  "_organization",
  "type",
  "event_status",
  "privacy",
  "timezone",
  "age_limit",
];

EventConst.dateRangeOptions = [
  "announcement",
  "event_start",
  "event_end",
  "createdAt",
];

// Projections
EventConst.eventP =
  "_id _created_by _organization event_id title type event_status description privacy _venue artists genre presented_by timezone announcement event_start event_end door_open lineup images age_limit re_entry_allowed currency ticket_limit_per_user _ticket_tiers internal_notes";

// Enums
EventConst.types = ["party", "dj", "concert"];
EventConst.genres = [
  "house",
  "electronic",
  "techno",
  "Pop",
  "tech-house",
  "deep-house",
  "edm",
  "afro-house",
  "reggaton",
  "disco",
  "indie",
  "trap",
  "pop",
  "rock",
  "jazz",
  "punk",
  "idle",
  "alternative",
  "hiphop",
];
EventConst.timezones = {
  COT: "COT",
  UTC: "UTC",
  EST: "EST",
  EDT: "EDT",
  CST: "CST",
  CDT: "CDT",
  MST: "MST",
  MDT: "MDT",
  PST: "PST",
  PDT: "PDT",
  BST: "BST",
  GMT: "GMT",
  CET: "CET",
  CEST: "CEST",
  IST: "IST",
  JST: "JST",
  AEST: "AEST",
  AEDT: "AEDT",
  NZST: "NZST",
  NZDT: "NZDT",
};
EventConst.event_status = {
  DRAFT: "draft",
  ACTIVE: "active",
  COMPLETED: "completed",
};
EventConst.privacy = {
  PUBLIC: "public",
  HIDDEN: "hidden",
  PRIVATE: "private",
};
EventConst.image_types = {
  EVENT: "event",
};
EventConst.currencies = {
  COL: "COL",
  USD: "USD",
  SAR: "SAR",
  UED: "UED",
  POUND: "POUND",
};

export default EventConst;
