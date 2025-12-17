import { Schema, model } from "mongoose";

const artistSchema = Schema(
  {
    name: { type: String, required: true },
    spotify_id: { type: String, required: false },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);




const ArtistModel = model("Artist", artistSchema);
export default ArtistModel;
