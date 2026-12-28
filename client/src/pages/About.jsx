import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Heart,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const About = () => {
  return (
    <main className="bg-[#faf9f6] text-[#292722] overflow-hidden">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-7">
            <span className="w-9 h-px bg-[#a18455]" />
            <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
              Discover QuickiStay
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-20 items-end">
            <div>
              <h1 className="font-playfair text-5xl sm:text-6xl lg:text-[76px] leading-[1.08]">
                More than a stay.
                <span className="block italic text-[#a18455]">
                  A feeling of belonging.
                </span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="text-[#77736c] text-base leading-8 max-w-lg">
                We believe the right place can make a journey unforgettable.
                QuickiStay brings together thoughtfully selected stays and
                effortless booking to make every trip feel a little more
                special.
              </p>

              <Link
                to="/rooms"
                className="inline-flex items-center gap-3 mt-7 text-sm font-medium border-b border-[#a18455] pb-2 hover:text-[#a18455] transition"
              >
                Explore our stays
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-14 h-[320px] sm:h-[430px] lg:h-[550px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2000&q=85"
              alt="Beautiful luxury hotel interior"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-7 md:p-12">
              <p className="text-white/80 text-[10px] tracking-[3px] uppercase">
                The art of staying well
              </p>
              <p className="font-playfair text-white text-2xl md:text-4xl mt-3">
                Find a place that feels like yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1100&q=85"
              alt="Peaceful resort swimming pool"
              className="w-full h-[420px] md:h-[550px] object-cover"
            />

            <div className="absolute -bottom-6 -right-3 md:-right-8 bg-[#a18455] text-white p-6 md:p-8 max-w-[210px]">
              <p className="font-playfair text-3xl italic">Every</p>
              <p className="font-playfair text-3xl italic">journey</p>
              <p className="text-xs tracking-widest uppercase mt-3 text-white/80">
                Deserves a beautiful stay
              </p>
            </div>
          </div>

          <div className="lg:pl-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#a18455]" />
              <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
                Our Story
              </p>
            </div>

            <h2 className="font-playfair text-4xl md:text-5xl leading-tight">
              Hospitality begins with
              <span className="italic text-[#a18455]"> how you feel.</span>
            </h2>

            <div className="space-y-5 mt-7 text-sm md:text-base leading-8 text-[#77736c]">
              <p>
                At QuickiStay, we believe choosing accommodation should be one
                of the most enjoyable parts of planning a trip.
              </p>

              <p>
                Our goal is to make discovering and booking a place to stay
                simple, comfortable and inspiring. Whether you are travelling
                for a weekend escape, a family holiday or a business trip, we
                want the experience to feel effortless.
              </p>

              <p>
                From discovering the right room to looking forward to your
                arrival, every detail matters to us.
              </p>
            </div>

            <div className="mt-9">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-3 bg-[#292722] text-white px-7 py-4 text-sm hover:bg-[#a18455] transition"
              >
                Find your next stay
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-[#292a27] text-white py-20 md:py-28 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[3px] text-[#c0a47a] font-semibold">
              What matters to us
            </p>

            <h2 className="font-playfair text-4xl md:text-5xl leading-tight mt-5">
              The little things make
              <span className="italic text-[#c0a47a]"> a big difference.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            <div className="border-t border-white/20 pt-7">
              <Heart size={25} className="text-[#c0a47a]" />
              <h3 className="font-playfair text-2xl mt-6">
                Thoughtful experiences
              </h3>
              <p className="text-sm text-white/60 leading-7 mt-4">
                We believe a memorable stay comes from comfort, attention to
                detail and a welcoming experience.
              </p>
            </div>

            <div className="border-t border-white/20 pt-7">
              <ShieldCheck size={25} className="text-[#c0a47a]" />
              <h3 className="font-playfair text-2xl mt-6">
                Confidence in every booking
              </h3>
              <p className="text-sm text-white/60 leading-7 mt-4">
                We aim to make finding accommodation and managing reservations
                straightforward and convenient.
              </p>
            </div>

            <div className="border-t border-white/20 pt-7">
              <Sparkles size={25} className="text-[#c0a47a]" />
              <h3 className="font-playfair text-2xl mt-6">Simple by design</h3>
              <p className="text-sm text-white/60 leading-7 mt-4">
                From browsing rooms to completing a reservation, we value a
                smooth and uncomplicated journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 md:py-28 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
                Made for every journey
              </p>

              <h2 className="font-playfair text-4xl md:text-5xl mt-5 leading-tight">
                Wherever life
                <span className="italic text-[#a18455]"> takes you.</span>
              </h2>

              <p className="text-sm md:text-base text-[#77736c] leading-8 mt-6 max-w-lg">
                A spontaneous getaway, a long-awaited holiday or an important
                work trip. Whatever brings you somewhere new, QuickiStay helps
                you find a place to settle in and enjoy the moment.
              </p>

              <Link
                to="/rooms"
                className="inline-flex items-center gap-3 mt-8 text-sm border-b border-[#a18455] pb-2 hover:text-[#a18455] transition"
              >
                Browse available rooms
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=85"
                alt="Luxury hotel exterior"
                className="w-full h-64 md:h-80 object-cover mt-10"
              />

              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=85"
                alt="Elegant hotel room"
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 md:px-12 lg:px-20 pb-20">
        <div className="max-w-7xl mx-auto bg-[#eeeae2] py-16 md:py-20 px-6 md:px-14 text-center">
          <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
            Your next chapter awaits
          </p>

          <h2 className="font-playfair text-4xl md:text-6xl text-[#292722] mt-5 leading-tight">
            Make room for
            <span className="italic text-[#a18455]"> somewhere new.</span>
          </h2>

          <p className="text-sm text-[#77736c] mt-5 max-w-lg mx-auto leading-7">
            Discover a stay that makes your next journey even more memorable.
          </p>

          <Link
            to="/rooms"
            className="inline-flex items-center gap-3 mt-8 bg-[#292722] text-white px-8 py-4 text-sm hover:bg-[#a18455] transition"
          >
            Explore QuickiStay
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
