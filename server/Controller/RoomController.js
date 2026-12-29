import { EnterpriseConnectionTestRunOauthPayload } from "@clerk/express";
import hotelModel from "../models/HotelModel.js";
import RoomModel from "../models/RoomModel.js";
import { v2 as cloudinary } from "cloudinary";


// Create Rooms
export const createRooms = async (req, res) => {
    try {
        const { pricePerNight, amenities, roomType } = req.body;

        const hotel = await hotelModel.findOne({
            owner: req.auth.userId
        });

        if (!hotel) {
            return res.status(404).json({
                success: false,
                message: "No hotel found"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please upload room images"
            });
        }

        // Upload images to Cloudinary
        const uploadImages = req.files.map(async (file) => {
            const response = await cloudinary.uploader.upload(file.path);
            return response.secure_url;
        });

        const images = await Promise.all(uploadImages);

        // Create room
        await RoomModel.create({
            hotel: hotel._id,
            roomType,
            pricePerNight: Number(pricePerNight),
            amenities: JSON.parse(amenities),
            images
        });

        return res.status(201).json({
            success: true,
            message: "Room created successfully"
        });

    } catch (error) {
        console.error("Room Create Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Get Rooms
export const getRooms = async (req, res) => {
    try {
        const rooms = await RoomModel.find({
            isAvailable: true
        })
        .populate({
            path: "hotel",
            populate: {
                path: "owner",
                select: "image"
            }
        })
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            rooms
        });

    } catch (error) {
        console.error("Get Rooms Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

//Get OwnerRoom
export const getOwnerRooms = async (req, res) => {
    try {
        // Find hotel belonging to the logged-in owner
        const hotelData = await hotelModel.findOne({
            owner: req.auth.userId
        });

        if (!hotelData) {
            return res.status(404).json({
                success: false,
                message: "Hotel not found"
            });
        }

        // Find rooms belonging to this hotel
        const rooms = await RoomModel.find({
            hotel: hotelData._id
        }).populate("hotel");

        return res.status(200).json({
            success: true,
            rooms
        });

    } catch (error) {
        console.error("Get Owner Rooms Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};