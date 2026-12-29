import Hotel from "../models/HotelModel.js";
import User from "../models/UserModel.js";

export const registerHotel = async (req, res) => {
    try {
        const { name, address, contact, city } = req.body;
        const owner = req.user._id;

        // Check whether the user already registered a hotel
        const existingHotel = await Hotel.findOne({ owner });

        if (existingHotel) {
            return res.status(400).json({
                success: false,
                message: "User has already registered a hotel"
            });
        }

        // Create a new hotel
        await Hotel.create({
            name,
            address,
            contact,
            city,
            owner
        });

        // Update user role
        await User.findByIdAndUpdate(owner, {
            role: "hotelOwner"
        });

        return res.status(201).json({
            success: true,
            message: "Hotel registered successfully"
        });

    } catch (error) {
        console.error("Hotel Registration Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
