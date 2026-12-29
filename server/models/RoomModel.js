import mongoose from "mongoose"

const roomSchema = new mongoose.Schema(
  {
    hotel: { type: String, required: true },
    roomType: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    amenities: { type: Array, required: true },
    images: [{ type: String }],
    isAvailable: { type: Boolean, required: true },
  },
  { timestamps: true },
);

const RoomModel = mongoose.model("Room", roomSchema);

export default RoomModel;