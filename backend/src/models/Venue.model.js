import { Schema, model, Types } from "mongoose";

const VenueSchema = Schema(
  {
    // References
    _created_by: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    _organization: {
      type: Types.ObjectId,
      ref: "Organization",
    },

    //Google Place ID
    google_place_id: {
      type: String,
      required: true,
      unique: true,
    },

    //Automatically incremented Id like V-00001
    venue_id: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      minlength: 1,
      maxlength: 50,
    },
    email: {
      type: String,
    },
    phone: {
      country_code: { type: String, trim: true, default: null },
      number: { type: String, trim: true, default: null },
    },
    description: {
      type: String,
      minlength: 1,
      maxlength: 250,
    },
    address: {
      query: String,
      line1: String,
      line2: String,
      zip: String,
      region: String,
      country: String,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
      },
    },
    capacity: { type: Number },
    verified: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

VenueSchema.index({
  location: "2dsphere", // Index for querying by location
  _created_by: 1, // Index for querying by user (creator)
  _organization: 1, // Index for querying by organization
  venue_id: 1, // Unique index for event ID
  google_place_id: 1, // Unique index for Google Place ID
  title: 1, // Index for searching by event title
  capacity: 1, // Index for searching by event capacity
  verified: 1, // Index for searching by event verification status
});

// Make Model
const VenueModel = model("Venue", VenueSchema);

// Export Model
export default VenueModel;
