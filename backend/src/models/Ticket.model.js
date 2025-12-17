import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  // References
  _event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  _user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  _tier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TicketTier",
    required: true,
  },
  purchase_date: { type: Date, default: Date.now },
  status: { type: String, enum: ["purchased", "activated"], required: true },
  discount_code: {
    code: { type: String },
    used_time: { type: Date },
  },
  history: [
    {
      from_user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      to_user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      transfer_date: { type: Date },
    },
  ],
});

export default mongoose.model("Ticket", ticketSchema);
