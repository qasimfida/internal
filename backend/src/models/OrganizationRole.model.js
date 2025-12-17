import mongoose from "mongoose";

const OrganizationRoleSchema = new mongoose.Schema(
  {
    _user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    _organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    role: {
      type: String,
      enum: ["owner", "admin", "event_creator", "event_editor", "viewer"],
      required: true,
    },
    _organizerInvitation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OrganizerInvitation",
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("OrganizationRole", OrganizationRoleSchema);
