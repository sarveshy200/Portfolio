// src/components/Experience/Experience.jsx
import React, { useEffect, useState } from "react";

const Experience = () => {
  const [experienceData, setExperienceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://sarvesh-portfolio.gt.tc/wp-json/mobile/v1/experience")
      .then((res) => res.json())
      .then((data) => {
        setExperienceData(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching experience:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section
        id="experience"
        className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] text-center text-white"
      >
        <p>Loading Experience...</p>
      </section>
    );
  }

  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experienceData.map((exp, index) => (
          <div
            key={exp.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >
            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              {/* Role & Company */}
              <div className="flex flex-col">
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {exp.title}
                </h3>
                {exp.other_fields?.company_link && (
                  <a
                    href={exp.other_fields.company_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-400 hover:underline"
                  >
                    {exp.other_fields.company_link}
                  </a>
                )}
                {/* Duration */}
                <p className="text-sm text-gray-500 mt-2">
                  {exp.other_fields?.duration}
                </p>
              </div>

              {/* Description (with HTML) */}
              <div
                className="mt-4 text-gray-400"
                dangerouslySetInnerHTML={{ __html: exp.content }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
