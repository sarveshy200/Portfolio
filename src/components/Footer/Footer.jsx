import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    // Fetch API data
    const fetchFooterData = async () => {
      try {
        const response = await fetch("https://sarvesh-portfolio.gt.tc/wp-json/mobile/v1/header-section");
        const result = await response.json();
        if (result.status === "success") {
          setFooterData(result.data);
        }
      } catch (error) {
        console.error("Error fetching footer data:", error);
      }
    };

    fetchFooterData();
  }, []);

  // Map social media names to icons
  const iconMap = {
    Github: <FaGithub />,
    Linkdin: <FaLinkedin />, // typo in API: "Linkdin"
    Facebook: <FaFacebook />,
    Twitter: <FaTwitter />,
    Instagram: <FaInstagram />,
    Youtube: <FaYoutube />,
  };

  // Smooth scroll
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">
          {footerData ? "Sarvesh Kumar Yadav" : "Loading..."}
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {footerData?.contact_us?.map((item, index) => (
            <a
              key={index}
              href={item.your_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {iconMap[item.social_media_name] || item.social_media_name}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Sarvesh Kumar Yadav. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
