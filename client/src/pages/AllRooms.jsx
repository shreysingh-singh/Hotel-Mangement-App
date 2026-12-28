import React, { useState } from "react";
import { assets, facilityIcons, roomsDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import StartRating from "../components/StartRating";

// Checkbox Component
const CheckBoxSection = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

// Radio Button Component
const RadioBtn = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={() => onChange(label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

const AllRooms = () => {
  const navigate = useNavigate();

  const [openFilters, setOpenFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [selectedSort, setSelectedSort] = useState("");

  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];

  const priceRange = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];

  const sortOptions = [
    "Price Low to High",
    "Price High to Low",
    "Newest First",
  ];

  // Handle Filters
  const handleFilterChange = (checked, label) => {
    setSelectedFilters((prev) =>
      checked ? [...prev, label] : prev.filter((item) => item !== label),
    );
  };

  // Clear Filters
  const clearFilters = () => {
    setSelectedFilters([]);
    setSelectedSort("");
  };

  // Navigate to Room Details
  const handleRoomClick = (roomId) => {
    navigate(`/rooms/${roomId}`);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="flex flex-col-reverse lg:flex-row items-start justify-between py-28 md:pt-25 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* Left Content */}
        <div className="w-full">
          <div className="flex flex-col items-start text-left">
            <h1 className="font-playfair text-4xl md:text-[40px]">
              Hotel Rooms
            </h1>

            <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-174">
              Discover exclusive offers and thoughtfully curated packages
              designed to elevate your stay, indulge your senses, and turn every
              journey into an unforgettable experience.
            </p>
          </div>

          {/* Room Listing */}
          {roomsDummyData.map((room) => (
            <div
              key={room._id}
              className="flex flex-col items-start md:flex-row py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0"
            >
              <img
                onClick={() => handleRoomClick(room._id)}
                src={room.images[0]}
                alt="hotel-img"
                title="View Room Details"
                className="max-h-64 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer"
              />

              <div className="md:w-1/2 flex flex-col gap-2">
                <p className="text-gray-500">{room.hotel.city}</p>

                <p
                  onClick={() => handleRoomClick(room._id)}
                  className="text-gray-800 text-3xl font-playfair cursor-pointer"
                >
                  {room.hotel.name}
                </p>

                {/* Rating */}
                <div className="flex items-center">
                  <StartRating />
                  <p className="ml-2">200+ reviews</p>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1 text-gray-500 mt-2 text-sm">
                  <img src={assets.locationIcon} alt="location-icon" />
                  <span>{room.hotel.address}</span>
                </div>

                {/* Room Amenities */}
                <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
                  {room.amenities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70"
                    >
                      <img
                        src={facilityIcons[item]}
                        alt={item}
                        className="w-5 h-5"
                      />
                      <p className="text-xs">{item}</p>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <p className="text-xl font-medium text-gray-700">
                  ${room.pricePerNight} /night
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Filter Content */}
        <div className="bg-white w-full lg:w-80 border border-gray-300 text-gray-600 max-lg:mb-8 lg:mt-16">
          {/* Filter Header */}
          <div
            className={`flex items-center justify-between px-5 py-2.5 border-gray-300 ${
              openFilters ? "border-b" : ""
            } lg:border-b`}
          >
            <p className="text-base font-medium text-gray-800">FILTERS</p>

            <div className="text-xs cursor-pointer">
              <span
                onClick={() => setOpenFilters(!openFilters)}
                className="lg:hidden"
              >
                {openFilters ? "HIDE" : "SHOW"}
              </span>

              <span
                onClick={clearFilters}
                className="hidden lg:block hover:text-black"
              >
                CLEAR
              </span>
            </div>
          </div>

          {/* Filter Options */}
          <div
            className={`${
              openFilters ? "h-auto" : "h-0 lg:h-auto"
            } overflow-hidden transition-all duration-700`}
          >
            {/* Popular Filters */}
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pb-2">Popular Filters</p>

              {roomTypes.map((room) => (
                <CheckBoxSection
                  key={room}
                  label={room}
                  selected={selectedFilters.includes(room)}
                  onChange={handleFilterChange}
                />
              ))}
            </div>

            {/* Price Range */}
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pb-2">Price Range</p>

              {priceRange.map((range) => (
                <CheckBoxSection
                  key={range}
                  label={`$ ${range}`}
                  selected={selectedFilters.includes(`$ ${range}`)}
                  onChange={handleFilterChange}
                />
              ))}
            </div>

            {/* Sort By */}
            <div className="px-5 pt-5 pb-5">
              <p className="font-medium text-gray-800 pb-2">Sort By</p>

              {sortOptions.map((option) => (
                <RadioBtn
                  key={option}
                  label={option}
                  selected={selectedSort === option}
                  onChange={setSelectedSort}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="bg-primary text-white hover:bg-primary-dull rounded-md px-4 py-2 cursor-pointer hover:bg-blue-800">Show more</button>
      </div>
      ;
    </>
  );
};

export default AllRooms;


