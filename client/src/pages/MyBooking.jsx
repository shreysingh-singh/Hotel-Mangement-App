import React from "react";
import { Link } from "react-router-dom";
import Title from "../components/Tittle";
import { userBookingsDummyData } from "../assets/assets";
import {
  MapPin,
  Users,
  CalendarDays,
  ArrowUpRight,
  CreditCard,
  CheckCircle2,
  Clock,
  Moon,
  ArrowRight,
} from "lucide-react";

const MyBooking = () => {
  const bookings = userBookingsDummyData || [];

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;

    const days = new Date(checkOut).getTime() - new Date(checkIn).getTime();

    return Math.max(0, Math.ceil(days / (1000 * 60 * 60 * 24)));
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] pt-28 pb-20 px-4 md:px-10 lg:px-20">
      {/* Intro */}
      <section className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-[#a18455]" />
          <span className="text-[10px] uppercase tracking-[3px] text-[#9b8058]">
            QuickiStay / Guest Area
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 pb-9 border-b border-[#e5e0d6]">
          <div className="max-w-2xl">
            <Title
              title="Your time away, beautifully arranged."
              subTitle="A considered collection of your stays. Review your reservations and get ready for your next experience."
              align="left"
            />
          </div>

          <div className="text-sm text-[#827d73]">
            {bookings.length} {bookings.length === 1 ? "stay" : "stays"} booked
          </div>
        </div>
      </section>

      {/* Reservation Collection */}
      <section className="max-w-7xl mx-auto mt-10">
        {bookings.length > 0 ? (
          <div className="space-y-10">
            {bookings.map((item, index) => {
              const nights = getNights(item.checkInDate, item.checkOutDate);

              return (
                <article
                  key={item._id}
                  className="grid grid-cols-1 lg:grid-cols-[1fr_310px] bg-white shadow-[0_8px_35px_rgba(44,39,29,0.045)]"
                >
                  {/* Main Reservation */}
                  <div className="p-5 md:p-8 lg:p-9">
                    {/* Card Heading */}
                    <div className="flex justify-between items-center gap-4 mb-6">
                      <p className="text-[10px] tracking-[2px] uppercase text-[#9b8058]">
                        Reservation {String(index + 1).padStart(2, "0")}
                      </p>

                      <div
                        className={`flex items-center gap-1.5 text-xs ${
                          item.isPaid ? "text-[#557b59]" : "text-[#b17b42]"
                        }`}
                      >
                        {item.isPaid ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          <Clock size={14} />
                        )}
                        {item.isPaid ? "Payment confirmed" : "Payment pending"}
                      </div>
                    </div>

                    {/* Hotel Image and Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-6">
                      <div className="h-52 sm:h-52 overflow-hidden bg-[#eeebe4]">
                        {item.room?.images?.[0] ? (
                          <img
                            src={item.room.images[0]}
                            alt={item.hotel?.name || "Hotel"}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center text-sm text-gray-400">
                            Hotel image unavailable
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col justify-center">
                        <p className="text-[10px] uppercase tracking-[2px] text-[#a18455] mb-3">
                          Your selected stay
                        </p>

                        <h2 className="font-playfair text-3xl md:text-4xl text-[#292722] leading-tight">
                          {item.hotel?.name || "Your Hotel"}
                        </h2>

                        <p className="text-sm text-[#888278] mt-3">
                          {item.room?.roomType || "Room"}
                        </p>

                        <div className="flex items-start gap-2 mt-5 text-sm text-[#77736c]">
                          <MapPin
                            size={15}
                            className="mt-0.5 shrink-0 text-[#a18455]"
                          />
                          <span>
                            {item.hotel?.address || "Address unavailable"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Stay Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 mt-9 py-6 border-y border-[#eeeae2] gap-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-[1.5px] text-[#99948a] mb-3">
                          Arrival
                        </p>

                        <div className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-[#a18455]" />
                          <p className="text-sm text-[#302e29] font-medium">
                            {formatDate(item.checkInDate)}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[1.5px] text-[#99948a] mb-3">
                          Departure
                        </p>

                        <div className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-[#a18455]" />
                          <p className="text-sm text-[#302e29] font-medium">
                            {formatDate(item.checkOutDate)}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[1.5px] text-[#99948a] mb-3">
                          Travellers
                        </p>

                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-[#a18455]" />
                          <p className="text-sm text-[#302e29] font-medium">
                            {item.guests}{" "}
                            {item.guests === 1 ? "Guest" : "Guests"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Stay Duration */}
                    <div className="flex items-center justify-between gap-3 mt-6">
                      <div className="flex items-center gap-2 text-xs text-[#888278]">
                        <Moon size={14} className="text-[#a18455]" />
                        {nights > 0
                          ? `${nights} ${nights === 1 ? "night" : "nights"} stay`
                          : "Stay duration unavailable"}
                      </div>

                      <p className="text-[10px] text-[#a49e93]">
                        Booking reference: {item._id}
                      </p>
                    </div>
                  </div>

                  {/* Price Panel */}
                  <aside className="bg-[#292a27] text-white p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[2.5px] text-[#c1a77d]">
                        Reservation Summary
                      </p>

                      <div className="mt-10">
                        <p className="text-xs text-[#aaa69d]">Total amount</p>

                        <h3 className="font-playfair text-4xl mt-2">
                          ${item.totalPrice}
                        </h3>
                      </div>

                      <div className="mt-9 space-y-4 border-t border-white/15 pt-6">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#aaa69d]">Accommodation</span>
                          <span className="text-white">
                            {item.room?.roomType || "Room"}
                          </span>
                        </div>

                        <div className="flex justify-between text-xs">
                          <span className="text-[#aaa69d]">Duration</span>
                          <span className="text-white">
                            {nights > 0 ? `${nights} nights` : "—"}
                          </span>
                        </div>

                        <div className="flex justify-between text-xs">
                          <span className="text-[#aaa69d]">Guests</span>
                          <span className="text-white">{item.guests}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10">
                      <div className="border-t border-white/15 pt-5 mb-6">
                        <div className="flex items-center gap-2 text-xs">
                          {item.isPaid ? (
                            <>
                              <CheckCircle2
                                size={15}
                                className="text-[#b8c9a9]"
                              />
                              <span className="text-[#d5ddce]">
                                Your payment is complete.
                              </span>
                            </>
                          ) : (
                            <>
                              <Clock size={15} className="text-[#d9b27c]" />
                              <span className="text-[#e2c59f]">
                                Payment is still pending.
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {!item.isPaid ? (
                        <button
                          type="button"
                          className="w-full flex justify-center items-center gap-2 bg-[#b59a70] hover:bg-[#c5aa80] text-[#25251f] py-3.5 text-sm font-medium transition"
                        >
                          <CreditCard size={16} />
                          Complete payment
                        </button>
                      ) : (
                        <div className="w-full text-center border border-white/20 py-3.5 text-xs text-[#ded8ca]">
                          Payment received
                        </div>
                      )}

                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 mt-4 text-xs text-[#d1c9b9] hover:text-white transition"
                      >
                        View booking details
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </aside>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white text-center py-24 px-6">
            <p className="text-xs uppercase tracking-[3px] text-[#a18455]">
              A world of stays awaits
            </p>

            <h2 className="font-playfair text-3xl md:text-4xl text-[#292722] mt-5">
              Nothing booked just yet.
            </h2>

            <p className="max-w-md mx-auto text-sm text-[#858075] mt-4 leading-7">
              Find a place that feels like yours. Your next memorable experience
              begins with the right stay.
            </p>

            <Link
              to="/rooms"
              className="inline-flex items-center gap-3 mt-8 bg-[#a18455] text-white px-7 py-3.5 text-sm hover:bg-[#896c42] transition"
            >
              Discover our stays
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* Closing Section */}
      <footer className="max-w-7xl mx-auto mt-16 pt-7 border-t border-[#e5e0d6] flex flex-col md:flex-row justify-between gap-3">
        <p className="font-playfair italic text-lg text-[#625c51]">
          "A good stay becomes a beautiful memory."
        </p>

        <p className="text-xs text-[#99948a]">
          QUICKISTAY · HOSPITALITY, CONSIDERED.
        </p>
      </footer>
    </main>
  );
};

export default MyBooking;
