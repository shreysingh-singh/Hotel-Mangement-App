import express from "express";
import upload from "../middleware/UploadMiddleware.js";
import { protect } from "../middleware/AuthMiddleware.js";
import { createRooms, getOwnerRooms, getRooms, toggleAvailability } from "../Controller/RoomController.js";


const RoomRoute = express.Router();

RoomRoute.post("/", upload.array("images", 4), protect, createRooms);
RoomRoute.get("/", getRooms);
RoomRoute.get("/owner", protect, getOwnerRooms);
RoomRoute.post("/toggle-availability", protect, toggleAvailability);

export default RoomRoute;