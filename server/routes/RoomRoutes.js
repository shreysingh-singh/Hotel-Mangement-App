import express from "express";
import upload from "../middleware/UploadMiddleware.js";
import { protect } from "../middleware/AuthMiddleware.js";
import { createRooms } from "../Controller/RoomController.js";


const RoomRoute = express.Router();

RoomRoute.post("/", upload.array("images", 4), protect, createRooms);

export default RoomRoute;