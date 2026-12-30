
import BookingModel from "../models/BookingModel.js";
import hotelModel from "../models/HotelModel.js";
import RoomModel from "../models/RoomModel.js";


//Function to check availability of the room
const checkAvailability = async ({
  checkInDate,
  checkOutDate,
  room,
}) => {
  try {
    const bookings = await BookingModel.find({
      room,
      checkInDate: { $lte: checkOutDate },
      checkOutDate: { $gte: checkInDate },
    });

    const isAvailable = bookings.length === 0;
    return isAvailable;
  } catch (error) {
    console.error("Booking Availability Error:", error.message);
    throw error;
  }
};

// Api to check room availability

export const checkAvailabilityApi = async(req, res) => {
    try {
        const { checkInDate, checkOutDate, room } = req.body;
        const isAvailable = await checkAvailability({
          checkInDate,
          checkOutDate,
          room,
        });
        res.status(200).json({
            success: true,
            isAvailable
        })
    } catch (error) {
       console.error("Booking Availability Error:", error.message);

       return res.status(500).json({
         success: false,
         message: "Unable to check room availability",
       });
    }
}

// Api to check room availability
export const createBooking = async(req, res) => {
    try {
        const { checkInDate, checkOutDate, room, guests } = req.body;
        const user = req.user._id;

        //Before Booking check availability
        const isAvailable = await checkAvailability({
          checkInDate,
          checkOutDate,
          room,
        });

        if(!isAvailable){
            return res.status(401).json({
                message: "Room is not available"
            })
        }

        //Get total price from room
        const roomData = await RoomModel.findById(room).populate("hotel");
        let totalPrice = roomData.pricePerNight;

        //Calculate total price base on Nights
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);
        const timeDiff = checkOut.getTime() - checkIn.getTime();
        const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));

        totalPrice *= nights;

        const booking = await BookingModel.create({
            user,
            room,
            hotel: roomData.hotel._id,
            guests: +guests,
            checkInDate,
            checkOutDate,
            totalPrice

        });

        res.status(200).json({
            success: true,
            message: "Booking created successfully"
        })

    } catch (error) {
         console.error("Booking Availability Error:", error.message);

         return res.status(500).json({
           success: false,
           message: "Unable to check room availability",
         });
    }
}

//Api to get user booking
export const getUserBooking = async(req, res) => {
  try {
    const user = req.user._id;
    const booking = await BookingModel.find({ user })
      .populate("room hotel")
      .sort({ createdAt: -1 });

    (res.status(200),
      json({
        success: true,
        booking,
      }));
  } catch (error) {
    console.error("Get User Booking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user bookings",
    });
  }
}


//APi to get hotel booking details
export const getHotelBooking = async(req, res) => {
  try {
    
    const hotel = await hotelModel.findOne({ owner: req.auth.userId });
    if (!hotel) {
      return res.status(401).json({
        success: false,
        message: "Hotel does not found!",
      });
    }
    const bookings = await BookingModel
      .find({ hotel: hotel._id })
      .populate("room hotel user")
      .sort({ createdAt: -1 });

    //Total Booking
    const totalBooking = bookings.length;

    //Total Revenue
    const totalRevenue = bookings.reduce(
      (acc, booking) => acc + booking.totalPrice, 0
    );

    res.status(200).json({
      success: true,
      dashboardData: { totalBooking, totalRevenue, bookings },
    });
  } catch (error) {
    console.error("Get Hotel Booking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch hotel bookings",
    });
  }

}


