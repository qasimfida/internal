import mongoose from "mongoose";

const EventInvitationSchema = new mongoose.Schema({
  email: {
    type: String,
  },
  phone_number: {
    type: String,
  },
  _invited_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  _invited_user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  event_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  _organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  single_use: {
    type: Boolean,
    default: true,
  },
  role: {
    type: String,
    enum: ["admin", "organizer", "staff", "viewer"],
    required: true,
  },
  invitation_code: {
    type: String,
  },
  redeeemable_by_code: {
    type: Boolean,
    default: false,
  },
  _redeemed_by: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  active: {
    type: Boolean,
    default: true,
  },
  expires_at: {
    type: Date,
  },
});

export default mongoose.model("EventInvitation", EventInvitationSchema);
