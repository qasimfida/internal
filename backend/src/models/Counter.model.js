import mongoose from "mongoose";
import CounterConst from "../consts/counter.const.js";

const counterSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      enum: Object.values(CounterConst._id),
      required: true,
    },
    seq: { type: Number, default: 0 },
    isUsed: { type: Boolean, default: false },
  },
  { versionKey: false, timestamps: true },
);

const CounterModel = mongoose.model("Counter", counterSchema);

export default CounterModel;
