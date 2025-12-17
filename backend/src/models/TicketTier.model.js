// Initialize mongoose
import mongoose from "mongoose";
import TicketConst from "../consts/ticket.const.js";

const TicketTierSchema = new mongoose.Schema({
  // References
  _event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },

  name: {
    type: String,
  },
  description: {
    type: String,
  },
  quantity: { type: Number },
  privacy: {
    type: String,
    enum: Object.values(TicketConst.privacy),
    default: TicketConst.privacy.PUBLIC,
  },
  redemption_code: { type: String },
  type: {
    type: String,
    enum: Object.values(TicketConst.types),
    default: TicketConst.types.FREE,
  },
  currency: {
    type: String,
    enum: Object.values(TicketConst.currencies),
    default: TicketConst.currencies.COL,
  },
  price: { type: Number, default: 0, required: true },
  start_availability: { type: Date },
  end_availability: { type: Date },
  limit_purchase_quantity: { type: Number, default: false },
  disable_ticket: { type: Boolean, default: false },
  require_approval: { type: Boolean, default: false },
  password_protected: { type: Boolean, default: false },
  activation_window: {
    start_time: { type: Date },
    end_time: { type: Date },
  },
  active: { type: Boolean, default: true },
});

TicketTierSchema.index({
  _event: 1, // Frequently queried by event
  name: 1, // Search by name
  price: 1, // Filtering by price
  start_availability: 1, // Query by availability start date
  end_availability: 1, // Query by availability end date
  privacy: 1, // Query by privacy
  type: 1, // Query by type (paid/free)
});

export default mongoose.model("TicketTier", TicketTierSchema);
