import { Schema, model } from "mongoose";
import config from "../config/index.js";

const OrganizationSchema = Schema(
  {
    _created_by: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    website: {
      type: String,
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
    image: String,
    facebookID: String,
    instagramID: String,
    twitterID: String,
    status: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);
// Post-middleware function
OrganizationSchema.post(
  /^find|^findOne|^findById/,
  async function (docs, next) {
    // Check the response is object
    if (typeof docs === "object" && !Array.isArray(docs)) {
      if (docs?.image) {
        docs.image = docs.image.includes("https:")
          ? docs.image
          : `${config.aws_s3bucket_url}/${docs.image}`;
      }
    }

    // Check IF the response is object
    if (Array.isArray(docs)) {
      let transformedDocs = [];

      for (let item of docs) {
        if (item?.image) {
          item.image = item.image.includes("https:")
            ? item.image
            : `${config.aws_s3bucket_url}/${item.image}`;
        }

        transformedDocs.push(item);
      }
      docs = transformedDocs;
    }
    next();
  },
);

// Make Model
const OrganizationModel = model("Organization", OrganizationSchema);

// Export Model
export default OrganizationModel;
