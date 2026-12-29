import express from 'express';
import { protect } from "../middleware/AuthMiddleware.js";
import { registerHotel } from '../Controller/HotelController.js';

const hotelRoutes = express.Router();

hotelRoutes.get("/", protect, registerHotel);

export default hotelRoutes;