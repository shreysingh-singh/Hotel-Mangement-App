import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebookF,
  faPinterestP,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const sections = [
    {
      title: "EXPLORE",
      links: [
        { name: "Discover Hotels", path: "/rooms" },
        { name: "Destinations", path: "/rooms" },
        { name: "Special Offers", path: "/offers" },
        { name: "Featured Stays", path: "/rooms" },
      ],
    },
    {
      title: "INFORMATION",
      links: [
        { name: "About QuickiStay", path: "/about" },
        { name: "My Bookings", path: "/my-bookings" },
        { name: "Services", path: "/services" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      title: "TRAVEL JOURNAL",
      links: [
        { name: "Lifestyle", path: "/blog" },
        { name: "Travel Stories", path: "/blog" },
        { name: "Destinations", path: "/rooms" },
        { name: "Experiences", path: "/blog" },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: faInstagram,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: faFacebookF,
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: faPinterestP,
      href: "https://pinterest.com",
      label: "Pinterest",
    },
    {
      icon: faTiktok,
      href: "https://tiktok.com",
      label: "TikTok",
    },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=85",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=85",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=85",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=85",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=85",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=85",
  ];

  const handleNewsletter = (e) => {
    e.preventDefault();
    // Connect your newsletter API here.
  };

  return (
    <footer className="bg-[#F8F7F5] text-[#292929] mt-20">
      {/* TOP FOOTER */}
      <div className="px-7 md:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 py-16 md:py-20">
          {/* NEWSLETTER */}
          <div className="lg:pr-5">
            <h2 className="font-playfair text-2xl md:text-3xl text-[#292929]">
              Get on the List
            </h2>

            <p className="text-sm text-gray-500 mt-3 leading-6">
              Be the first to discover exceptional stays, exclusive offers and
              inspiring destinations.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="flex items-stretch mt-5 w-full"
            >
              <input
                type="email"
                required
                placeholder="Email Address"
                aria-label="Email Address"
                className="min-w-0 flex-1 bg-white border border-[#E7E5E2]
                px-3 py-3 text-xs outline-none focus:border-black
                placeholder:text-gray-500"
              />

              <button
                type="submit"
                className="bg-[#a18455] text-white px-7 text-xs
                tracking-widest hover:bg-[#896c42] transition-colors"
              >
                GO
              </button>
            </form>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-5 mt-6">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-[#333] hover:text-[#999]
                  transition-colors duration-300"
                >
                  <FontAwesomeIcon icon={icon} size="sm" />
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3
                className="text-[10px] font-semibold tracking-[2px]
              text-[#555] mb-5"
              >
                {section.title}
              </h3>

              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-[13px] text-[#333]
                      hover:text-gray-500 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* IMAGE GALLERY */}
      <div
        className="relative w-full h-[160px] md:h-[190px] lg:h-[220px]
      overflow-hidden"
      >
        <div className="grid grid-cols-3 sm:grid-cols-6 h-full w-full">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`h-full overflow-hidden ${
                index === 5 ? "hidden sm:block" : ""
              }`}
            >
              <img
                src={image}
                alt={`QuickiStay travel inspiration ${index + 1}`}
                className="w-full h-full object-cover
                grayscale-[20%] hover:grayscale-0 hover:scale-105
                transition-all duration-700"
              />
            </div>
          ))}
        </div>

        {/* FOLLOW ALONG */}
        <div
          className="absolute left-5 md:left-12 bottom-7
        bg-white/95 px-5 md:px-7 py-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span className="font-playfair italic text-xl md:text-2xl">
              Follow along
            </span>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] tracking-[1px] font-semibold
              text-gray-500 hover:text-black transition-colors"
            >
              @QUICKISTAY
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="bg-[#EDEAE7] px-7 md:px-12 lg:px-20 xl:px-28">
        <div
          className="min-h-[65px] flex flex-col sm:flex-row
        items-center justify-between gap-4 py-5"
        >
          {/* LEFT */}
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="text-[9px] tracking-[1.5px] uppercase
              text-gray-600 hover:text-black"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-[9px] tracking-[1.5px] uppercase
              text-gray-600 hover:text-black"
            >
              Disclosure
            </Link>
          </div>

          {/* COPYRIGHT */}
          <p
            className="text-[9px] tracking-[1.5px] uppercase
          text-gray-500 text-center"
          >
            © {new Date().getFullYear()} QUICKISTAY. ALL RIGHTS RESERVED.
          </p>

          {/* BACK TO TOP */}
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            aria-label="Back to top"
            className="text-gray-700 hover:text-black
            transition-colors"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
