import express from "express";
import { checkAvailabilityApi, createBooking, getHotelBooking, getUserBooking } from "../Controller/BookingController.js";
import { protect } from "../middleware/AuthMiddleware.js";


const bookingRoutes = express.Router();


bookingRoutes.post('/check-availability', checkAvailabilityApi);
bookingRoutes.post("/post", protect, createBooking);
bookingRoutes.get("/user", protect, getUserBooking);
bookingRoutes.get("/hotel", protect, getHotelBooking);


export default bookingRoutes;

