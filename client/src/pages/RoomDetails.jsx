import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  assets,
  facilityIcons,
  roomCommonData,
  roomsDummyData,
} from "../assets/assets";
import StartRating from "../components/StartRating";
import {
  MapPin,
  CalendarDays,
  Users,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ChevronRight,
  UserRound,
} from "lucide-react";

const RoomDetails = () => {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guests, setGuests] = useState(1);

  // Find Room Details
  useEffect(() => {
    const foundRoom = roomsDummyData.find(
      (item) => String(item._id) === String(id),
    );

    setRoom(foundRoom || null);
    setMainImage(foundRoom?.images?.[0] || null);
  }, [id]);

  // Current Local Date
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  // Calculate Number of Nights
  const nights =
    checkInDate && checkOutDate
      ? Math.max(
          0,
          Math.round(
            (new Date(`${checkOutDate}T00:00:00`) -
              new Date(`${checkInDate}T00:00:00`)) /
              86400000,
          ),
        )
      : 0;

  // Calculate Total Price
  const totalPrice = nights * (room?.pricePerNight || 0);

  // Handle Booking
  const handleBooking = (e) => {
    e.preventDefault();

    if (!checkInDate || !checkOutDate || nights <= 0) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }

    const bookingDetails = {
      roomId: room._id,
      checkInDate,
      checkOutDate,
      guests,
      nights,
      totalPrice,
    };

    console.log("Booking Details:", bookingDetails);

    // Connect your booking API here.
  };

  // Room Not Found
  if (!room) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-playfair text-gray-800">Room not found</h2>

        <p className="text-gray-500 mt-3">
          Sorry, this accommodation is currently unavailable.
        </p>
      </div>
    );
  }

  const images = room.images || [];
  const amenities = room.amenities || [];
  const owner = room.hotel?.owner;

  return (
    <main className="min-h-screen bg-[#faf9f6] pt-28 pb-20 px-4 md:px-10 lg:px-20 xl:px-28">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <span>Home</span>
        <ChevronRight size={14} />
        <span>Rooms</span>
        <ChevronRight size={14} />
        <span className="text-gray-800">{room.roomType}</span>
      </div>

      {/* Hotel Heading */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[4px] text-[#a18455] font-semibold mb-3">
            Luxury Accommodation
          </p>

          <h1 className="text-3xl md:text-5xl font-playfair text-[#252525]">
            {room.hotel.name}
          </h1>

          <p className="text-gray-500 mt-3">{room.roomType}</p>

          <div className="flex flex-wrap items-center gap-3 mt-4">
            <StartRating />

            <span className="text-gray-300">|</span>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={16} className="text-[#a18455]" />
              {room.hotel.address}
            </div>
          </div>
        </div>

        <span className="w-fit bg-[#eee8dc] text-[#8b7048] text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-full">
          Premium Stay
        </span>
      </section>

      {/* Room Image Gallery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Main Image */}
        <div className="lg:col-span-8 h-[300px] md:h-[450px] lg:h-[510px] rounded-2xl overflow-hidden bg-gray-100">
          {mainImage && (
            <img
              src={mainImage}
              alt={room.hotel.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          )}
        </div>

        {/* Side Images */}
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3">
          {images
            .filter((image) => image !== mainImage)
            .slice(0, 2)
            .map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                onClick={() => setMainImage(image)}
                className="h-[145px] md:h-[220px] lg:h-full rounded-2xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`Room image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
        </div>
      </section>

      {/* Image Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              onClick={() => setMainImage(image)}
              className={`w-20 h-16 shrink-0 rounded-lg overflow-hidden border-2 transition ${
                mainImage === image ? "border-[#a18455]" : "border-transparent"
              }`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-14">
        {/* Left Section */}
        <div className="lg:col-span-2">
          {/* Room Description */}
          <div className="border-b border-gray-200 pb-9">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
              About the Accommodation
            </p>

            <h2 className="text-3xl md:text-4xl font-playfair text-[#252525] mt-3">
              Experience Luxury Like Never Before
            </h2>

            <p className="text-gray-500 leading-7 mt-4 max-w-2xl">
              Enjoy the comfort of a spacious two-bedroom apartment,
              thoughtfully designed to offer a relaxing stay with an authentic
              city-living experience. Each apartment is allocated on the ground
              floor, subject to availability. The listed price is for{" "}
              <strong>two guests</strong>. For larger groups, please select the
              correct number of guests in the booking section to view the
              applicable pricing.
            </p>
          </div>

          {/* Room Amenities */}
          <div className="py-9 border-b border-gray-200">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
              Our Facilities
            </p>

            <h3 className="text-2xl font-playfair text-[#252525] mt-3 mb-6">
              Everything You Need for a Perfect Stay
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {amenities.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition"
                >
                  {facilityIcons[item] ? (
                    <img
                      src={facilityIcons[item]}
                      alt=""
                      className="w-6 h-6 object-contain"
                    />
                  ) : (
                    <CheckCircle2 size={21} className="text-[#a18455]" />
                  )}

                  <span className="text-sm text-gray-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Common Specifications */}
          <div className="py-9 border-b border-gray-200">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
              Common Specifications
            </p>

            <h3 className="text-2xl font-playfair text-[#252525] mt-3 mb-6">
              Designed Around Your Comfort
            </h3>

            <div className="space-y-6">
              {roomCommonData.map((spec, index) => (
                <div className="flex items-start gap-4" key={index}>
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#f0ede7] flex items-center justify-center">
                    <img
                      src={spec.icon}
                      alt={`${spec.title} icon`}
                      className="w-6 h-6 object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-base font-medium text-gray-800">
                      {spec.title}
                    </p>

                    <p className="text-sm text-gray-500 mt-1 leading-6">
                      {spec.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guest Information */}
          <div className="py-9">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
              Guest Information
            </p>

            <h3 className="text-2xl font-playfair mt-3 mb-6">
              A Seamless Stay Experience
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Clock className="text-[#a18455] mt-1 shrink-0" size={22} />

                <div>
                  <h4 className="font-medium text-gray-800">Check-in</h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Check-in details will be shared with your reservation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="text-[#a18455] mt-1 shrink-0"
                  size={22}
                />

                <div>
                  <h4 className="font-medium text-gray-800">
                    Secure Reservation
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Your booking details are handled securely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <aside>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_12px_45px_rgba(0,0,0,0.07)] p-6 md:p-7 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
              Reserve Your Stay
            </p>

            <div className="flex items-end gap-2 mt-4">
              <h3 className="text-3xl font-playfair text-[#252525]">
                ${room.pricePerNight}
              </h3>

              <span className="text-sm text-gray-500 mb-1">/ night</span>
            </div>

            <p className="text-xs text-gray-400 mt-2 mb-7">
              Select your dates to calculate the total price.
            </p>

            <form onSubmit={handleBooking} className="space-y-5">
              {/* Check-In */}
              <div>
                <label
                  htmlFor="checkInDate"
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
                >
                  <CalendarDays size={16} className="text-[#a18455]" />
                  Check-in Date
                </label>

                <input
                  type="date"
                  id="checkInDate"
                  min={today}
                  value={checkInDate}
                  onChange={(e) => {
                    setCheckInDate(e.target.value);

                    if (checkOutDate && e.target.value >= checkOutDate) {
                      setCheckOutDate("");
                    }
                  }}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#a18455] focus:ring-2 focus:ring-[#a18455]/10"
                  required
                />
              </div>

              {/* Check-Out */}
              <div>
                <label
                  htmlFor="checkOutDate"
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
                >
                  <CalendarDays size={16} className="text-[#a18455]" />
                  Check-out Date
                </label>

                <input
                  type="date"
                  id="checkOutDate"
                  min={checkInDate || today}
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#a18455] focus:ring-2 focus:ring-[#a18455]/10"
                  required
                />
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor="guests"
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
                >
                  <Users size={16} className="text-[#a18455]" />
                  Number of Guests
                </label>

                <input
                  type="number"
                  id="guests"
                  min="1"
                  value={guests}
                  onChange={(e) =>
                    setGuests(Math.max(1, Number(e.target.value)))
                  }
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#a18455] focus:ring-2 focus:ring-[#a18455]/10"
                  required
                />
              </div>

              {/* Price Summary */}
              {nights > 0 && (
                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>
                      ${room.pricePerNight} × {nights} nights
                    </span>

                    <span>${totalPrice}</span>
                  </div>

                  <div className="flex justify-between font-semibold text-gray-800 border-t border-gray-100 pt-3">
                    <span>Total Amount</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
              )}

              {/* Book Now */}
              <button
                type="submit"
                className="w-full bg-[#a18455] hover:bg-[#896c42] active:scale-[0.98] transition-all text-white rounded-lg py-4 font-medium tracking-wide cursor-pointer"
              >
                Book Your Stay
              </button>

              <p className="text-center text-xs text-gray-400">
                Your reservation is not confirmed until booking is completed.
              </p>
            </form>
          </div>
        </aside>
      </section>

      {/* Hosted By */}
      <section className="mt-14 pt-10 border-t border-gray-200">
        <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold mb-6">
          Your Host
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-4">
            {owner?.image ? (
              <img
                src={owner.image}
                alt={owner.name || "Host"}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover border-2 border-[#eee8dc]"
              />
            ) : (
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-[#eee8dc] flex items-center justify-center">
                <UserRound size={30} className="text-[#a18455]" />
              </div>
            )}

            <div>
              <p className="text-lg md:text-xl font-medium text-gray-800">
                Hosted by {owner?.name || room.hotel.name}
              </p>

              <div className="flex items-center gap-2 mt-2">
                <StartRating />

                <span className="text-sm text-gray-500">Guest reviews</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="px-7 py-3 rounded-lg text-white bg-[#a18455] hover:bg-[#896c42] active:scale-95 transition-all cursor-pointer"
          >
            Contact Host
          </button>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="mt-14 bg-[#f0ede7] rounded-2xl p-7 md:p-10 flex flex-col md:flex-row items-center justify-between gap-5">
        <div>
          <p className="text-xs uppercase tracking-[3px] text-[#a18455] font-semibold">
            QuickiStay Hospitality
          </p>

          <h3 className="text-2xl md:text-3xl font-playfair text-[#252525] mt-2">
            Make Every Journey Memorable.
          </h3>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <ShieldCheck size={22} className="text-[#a18455]" />
          Thoughtfully Curated Stays
        </div>
      </section>
    </main>
  );
};

export default RoomDetails;

// Own
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { assets, facilityIcons, roomCommonData, roomsDummyData } from "../assets/assets";
// import StartRating from "../components/StartRating";

// const RoomDetails = () => {
//   const { id } = useParams();

//   const [room, setRoom] = useState(null);
//   const [mainImage, setMainImage] = useState(null);

//   const [checkInDate, setCheckInDate] = useState("");
//   const [checkOutDate, setCheckOutDate] = useState("");
//   const [guests, setGuests] = useState(1);

//   // Get Room Details
//   useEffect(() => {
//     const foundRoom = roomsDummyData.find((item) => item._id === id);

//     if (foundRoom) {
//       setRoom(foundRoom);
//       setMainImage(foundRoom.images[0]);
//     } else {
//       setRoom(null);
//       setMainImage(null);
//     }
//   }, [id]);

//   // Current Date
//   const today = new Date().toISOString().split("T")[0];

//   // Handle Booking
//   const handleBooking = (e) => {
//     e.preventDefault();

//     if (checkOutDate <= checkInDate) {
//       alert("Check-out date must be after check-in date.");
//       return;
//     }

//     const bookingDetails = {
//       roomId: room._id,
//       checkInDate,
//       checkOutDate,
//       guests,
//     };

//     console.log("Booking Details:", bookingDetails);
//     console.log("Hotel Owner:", room.hotel.owner);
//     console.log("Owner Image:", room.hotel.owner?.image);

//     // Connect your booking API here.
//   };

//   // Room Not Found
//   if (!room) {
//     return <div className="py-40 text-center">Room not found.</div>;
//   }

//   return (
//     <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
//       {/* Room Details */}
//       <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
//         <h1 className="text-3xl md:text-4xl font-playfair">
//           {room.hotel.name}

//           <span className="font-inter text-sm">({room.roomType})</span>
//         </h1>

//         <p className="text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
//           20% OFF
//         </p>
//       </div>

//       {/* Room Rating */}
//       <div className="flex items-center gap-1 mt-2">
//         <StartRating />
//         <p className="ml-2">200+ reviews</p>
//       </div>

//       {/* Room Address */}
//       <div className="flex items-center gap-1 text-gray-500 mt-2">
//         <img src={assets.locationIcon} alt="location-icon" />
//         <span>{room.hotel.address}</span>
//       </div>

//       {/* Room Images */}
//       <div className="flex flex-col lg:flex-row mt-6 gap-6">
//         {/* Main Image */}
//         <div className="lg:w-1/2 w-full">
//           <img
//             src={mainImage}
//             alt={room.hotel.name}
//             className="w-full shadow-lg object-cover rounded-xl"
//           />
//         </div>

//         {/* Image Gallery */}
//         <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
//           {room.images
//             .filter((image) => image !== mainImage)
//             .map((image, idx) => (
//               <img
//                 key={idx}
//                 onClick={() => setMainImage(image)}
//                 src={image}
//                 alt={`Room image ${idx + 1}`}
//                 className="w-full rounded-xl shadow-md object-cover cursor-pointer"
//               />
//             ))}
//         </div>
//       </div>

//       {/* Room Highlights */}
//       <div className="flex flex-col md:flex-row md:justify-between mt-10">
//         <div className="flex flex-col">
//           <h1 className="text-3xl md:text-4xl font-playfair">
//             Experience Luxury Like Never Before
//           </h1>

//           {/* Room Amenities */}
//           <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
//             {room.amenities.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
//               >
//                 <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />

//                 <p className="text-xs">{item}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Room Price */}
//         <p className="text-2xl font-medium">${room.pricePerNight} /night</p>
//       </div>

//       {/* Booking Form */}
//       <form
//         onSubmit={handleBooking}
//         className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16 max-w-6xl"
//       >
//         {/* Check-In */}
//         <div className="flex flex-col text-gray-500">
//           <label htmlFor="checkInDate" className="font-medium">
//             Check-In
//           </label>

//           <input
//             type="date"
//             id="checkInDate"
//             min={today}
//             value={checkInDate}
//             onChange={(e) => setCheckInDate(e.target.value)}
//             className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
//             required
//           />
//         </div>

//         {/* Check-Out */}
//         <div className="flex flex-col text-gray-500">
//           <label htmlFor="checkOutDate" className="font-medium">
//             Check-Out
//           </label>

//           <input
//             type="date"
//             id="checkOutDate"
//             min={checkInDate || today}
//             value={checkOutDate}
//             onChange={(e) => setCheckOutDate(e.target.value)}
//             className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
//             required
//           />
//         </div>

//         {/* Guests */}
//         <div className="flex flex-col text-gray-500">
//           <label htmlFor="guests" className="font-medium">
//             Guests
//           </label>

//           <input
//             type="number"
//             id="guests"
//             min="1"
//             value={guests}
//             onChange={(e) => setGuests(Number(e.target.value))}
//             className="max-w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
//             required
//           />
//         </div>

//         {/* Book Now Button */}
//         <button
//           type="submit"
//           className="bg-primary hover:bg-primary-dull active:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3 md:py-4 text-base cursor-pointer"
//         >
//           Book Now
//         </button>
//       </form>
//       {/* Comman Specification  */}
//       <div className="mt-25 space-y-4">
//         {roomCommonData.map((spec, idx) => (
//           <div className="flex items-start gap-2" key={idx}>
//             <img src={spec.icon} alt={`${spec.title}-icon`} className="w-6.5" />
//             <div>
//               <p className="text-base">{spec.title}</p>
//               <p className="text-gray-500">{spec.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Description  */}
//       <div className="max-w-3xl border-y border-gray-300 my-15 py-10 text gray-500">
//         <p>
//           Enjoy the comfort of a spacious two-bedroom apartment, thoughtfully
//           designed to offer a relaxing stay with an authentic city-living
//           experience. Each apartment is allocated on the ground floor, subject
//           to availability. The listed price is for **two guests**. For larger
//           groups, please select the correct number of guests in the booking
//           section to view the applicable pricing.
//         </p>
//       </div>
//       {/* Hosted By */}
//       <div className="flex flex-col items-start gap-5">
//         <div className="flex items-center gap-4">
//           <img
//             src={room.hotel.owner?.image || assets.defaultUserImage}
//             alt="Host"
//             className="h-14 w-14 md:h-18 md:w-18 rounded-full object-cover"
//           />

//           <div>
//             <p className="text-lg md:text-xl font-medium text-gray-800">
//               Hosted by {room.hotel.owner?.name || room.hotel.name }
//             </p>

//             <div className="flex items-center gap-2 mt-1">
//               <StartRating />
//               <span className="text-sm text-gray-500">200+ reviews</span>
//             </div>
//           </div>
//         </div>

//         <button
//           type="button"
//           className="px-7 py-3 rounded-lg text-white bg-primary hover:bg-primary-dull active:scale-95 transition-all cursor-pointer"
//         >
//           Contact Host
//         </button>
//       </div>
//     </div>
//   );
// };

// export default RoomDetails;

