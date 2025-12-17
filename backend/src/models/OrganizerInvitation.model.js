import mongoose from "mongoose";

const OrganizerInvitationSchema = new mongoose.Schema(
  {
    email: {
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
    _organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
    },
    role: {
      type: String,
      enum: ["owner", "admin", "event_creator", "event_editor", "viewer"],
      required: true,
    },
    _redeemed_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    active: {
      type: Boolean,
      default: true,
    },
    expires_at: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("OrganizerInvitation", OrganizerInvitationSchema);
