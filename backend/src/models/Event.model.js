import mongoose from "mongoose";
import EventConst from "../consts/event.const.js";
import CounterService from "../services/counter.service.js";

const eventSchema = new mongoose.Schema(
  {
    // References
    _created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    _organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    //Automatically incremented Id like E-00001
    event_id: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: EventConst.types,
    },
    event_status: {
      type: String,
      enum: Object.values(EventConst.event_status),
      default: EventConst.event_status.DRAFT,
    },
    description: {
      type: String,
      minlength: 1,
      maxlength: 1500,
    },
    privacy: {
      type: String,
      enum: Object.values(EventConst.privacy),
      default: EventConst.privacy.PUBLIC,
    },
    _venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
    },
    artists: [
      {
        _artist: { type: mongoose.Schema.Types.ObjectId, ref: "Artist" },
        spotify_id: { type: String },
      },
    ],
    genre: {
      type: [String],
      enum: EventConst.genres,
    },
    presented_by: { type: String },

    // Timeline
    timezone: {
      type: String,
      enum: Object.values(EventConst.timezones),
      default: EventConst.timezones.COT,
    },
    announcement: {
      type: Date,
    },
    event_start: {
      type: Date,
    },
    event_end: {
      type: Date,
    },

    // Lineup
    door_open: {
      type: Date,
    },
    lineup: [
      {
        _artist: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Artist",
        },
        start_time: {
          type: Date,
        },
      },
    ],

    // Image
    images: [{ type: { type: String }, url: { type: String } }],

    // Tickets
    age_limit: { type: Number, default: 18 },
    re_entry_allowed: { type: Boolean, default: false },
    currency: {
      type: String,
      enum: Object.values(EventConst.currencies),
      default: EventConst.currencies.COL,
    },
    ticket_limit_per_user: { type: Number, default: 0 },
    _ticket_tiers: [
      { type: mongoose.Schema.Types.ObjectId, ref: "TicketTier" },
    ],

    // Settings
    internal_notes: { type: String },
  },
  { timestamps: true, versionKey: false },
);

eventSchema.index({
  _created_by: 1, // Index for querying by user (creator)
  _organization: 1, // Index for querying by organization
  event_id: 1, // Unique index for event ID
  title: 1, // Index for searching by event title
  type: 1, // Index for filtering by event type
  event_start: 1, // Index for querying by event start date
  event_end: 1, // Index for querying by event end date
  _venue: 1, // Index for querying by venue
  event_start: 1, // Compound index for organization and start date
});

// Post-Middleware Function
eventSchema.post("save", async function () {
  if (this.event_id) {
    await CounterService.updateCounter("event", { isUsed: true });
  }
});

const EventModel = mongoose.model("Event", eventSchema);

export default EventModel;
