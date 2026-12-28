import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Clock,
  Compass,
  Mountain,
  Waves,
  Utensils,
  Sparkles,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    category: "NATURE & ESCAPES",
    title: "Find your quiet in the mountains.",
    description:
      "Wake up to fresh mountain air, beautiful landscapes and the peaceful rhythm of nature.",
    location: "Mountain retreats",
    duration: "Weekend escapes",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    icon: Mountain,
  },
  {
    number: "02",
    category: "COASTAL LIVING",
    title: "Let the ocean set the pace.",
    description:
      "Slow down beside the sea. Discover beautiful coastal stays, golden sunsets and days without a schedule.",
    location: "Coastal destinations",
    duration: "Relaxed getaways",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    icon: Waves,
  },
  {
    number: "03",
    category: "FOOD & CULTURE",
    title: "Discover a destination through its flavours.",
    description:
      "Explore local food, charming neighbourhoods and the little traditions that make every place unique.",
    location: "Cultural destinations",
    duration: "Local discoveries",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    icon: Utensils,
  },

];

const Experience = () => {
    const navigate = useNavigate();
  return (
    <main className="bg-[#faf9f6] text-[#292722] overflow-hidden">
      {/* Hero */}
      <section className="pt-32 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-7">
            <span className="w-9 h-px bg-[#a18455]" />
            <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
              The QuickiStay Collection
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-20 items-end">
            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-[78px] leading-[1.08]">
              Travel is about
              <span className="block italic text-[#a18455]">
                how it makes you feel.
              </span>
            </h1>

            <div className="lg:pb-2">
              <p className="text-[#77736c] text-sm md:text-base leading-8">
                Some journeys are about discovering somewhere new. Others are
                about finding a little time for yourself. Explore different ways
                to experience a destination with QuickiStay.
              </p>

              <a
                href="#discover"
                className="inline-flex items-center gap-3 mt-7 text-sm border-b border-[#a18455] pb-2 hover:text-[#a18455] transition"
              >
                Discover experiences
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Hero Photography */}
          <div className="relative mt-14 h-[350px] md:h-[480px] lg:h-[570px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=2000&q=85"
              alt="Beautiful mountain holiday retreat"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-7 md:bottom-14 md:left-14 max-w-xl">
              <p className="text-[10px] uppercase tracking-[3px] text-white/75">
                A different kind of getaway
              </p>

              <h2 className="font-playfair text-3xl md:text-5xl text-white mt-4 leading-tight">
                Make memories beyond the ordinary.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-28 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
              Beyond the destination
            </p>

            <h2 className="font-playfair text-4xl md:text-5xl leading-tight mt-5">
              The best journeys
              <span className="italic text-[#a18455]"> stay with you.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm md:text-base text-[#77736c] leading-8">
              A memorable trip is made of more than the place you visit. It is
              the morning view, the food you discover, the people you meet and
              the moments when you simply stop and enjoy where you are.
            </p>

            <p className="text-sm md:text-base text-[#77736c] leading-8 mt-5">
              We bring together travel inspiration and places to stay so you can
              make the most of every journey.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Categories */}
      <section
        id="discover"
        className="bg-[#f0ede7] py-20 md:py-28 px-5 md:px-12 lg:px-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
                Find your kind of escape
              </p>

              <h2 className="font-playfair text-4xl md:text-5xl mt-4">
                Experiences to remember.
              </h2>
            </div>

            <p className="text-sm text-[#77736c] max-w-sm leading-7">
              Different places, different moods. Find an experience that feels
              right for your next journey.
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <article
                  key={experience.number}
                  className={`grid grid-cols-1 lg:grid-cols-2 bg-[#faf9f6] ${
                    index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="h-[300px] md:h-[420px] overflow-hidden">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="flex flex-col justify-center p-7 md:p-12 lg:p-14">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#a18455] tracking-widest">
                        {experience.number}
                      </span>

                      <Icon size={21} className="text-[#a18455]" />
                    </div>

                    <p className="text-[10px] tracking-[2px] uppercase text-[#a18455] mt-8">
                      {experience.category}
                    </p>

                    <h3 className="font-playfair text-3xl md:text-4xl leading-tight mt-4">
                      {experience.title}
                    </h3>

                    <p className="text-sm text-[#77736c] leading-7 mt-5 max-w-md">
                      {experience.description}
                    </p>

                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 text-xs text-[#77736c]">
                      <span className="flex items-center gap-2">
                        <MapPin size={14} className="text-[#a18455]" />
                        {experience.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <Clock size={14} className="text-[#a18455]" />
                        {experience.duration}
                      </span>
                    </div>

                    <Link
                      to="/rooms"
                      className="inline-flex items-center gap-3 mt-9 text-sm border-b border-[#a18455] pb-2 w-fit hover:text-[#a18455] transition"
                    >
                      Find a place to stay
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="py-20 md:py-28 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] uppercase tracking-[3px] text-[#a18455] font-semibold">
              The art of getting away
            </p>

            <h2 className="font-playfair text-4xl md:text-5xl mt-5">
              A little inspiration for your next escape.
            </h2>

            <p className="text-sm text-[#77736c] leading-7 mt-5">
              Take a moment, picture somewhere beautiful and let your next
              journey take shape.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            <div className="col-span-2 row-span-2 h-[350px] md:h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85"
                alt="Beautiful resort destination"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>

            <div className="h-[168px] md:h-[240px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=85"
                alt="Elegant accommodation"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>

            <div className="h-[168px] md:h-[240px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=85"
                alt="Peaceful holiday home"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>

            <div className="col-span-2 h-[168px] md:h-[240px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85"
                alt="Mountain cabin getaway"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 md:px-12 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto bg-[#292a27] text-white px-7 py-16 md:px-16 md:py-20 text-center">
          <Compass size={26} className="mx-auto text-[#c0a47a]" />

          <p className="text-[10px] uppercase tracking-[3px] text-[#c0a47a] mt-6">
            Your next experience begins here
          </p>

          <h2 className="font-playfair text-4xl md:text-6xl leading-tight mt-5">
            Somewhere wonderful
            <span className="block italic text-[#c0a47a]">
              is waiting for you.
            </span>
          </h2>

          <p className="text-sm text-white/60 max-w-lg mx-auto leading-7 mt-5">
            Explore our collection of stays and find the perfect setting for
            your next adventure.
          </p>

          <Link
            onClick={() => {navigate('/rooms'); scrollTo(0,0)}}
            className="inline-flex items-center gap-3 mt-8 bg-[#b59a70] text-[#292722] px-8 py-4 text-sm font-medium hover:bg-[#c5aa80] transition"
          >
            Explore stays
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Experience;
