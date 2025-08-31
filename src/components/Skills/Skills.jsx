// src/components/Skills/Skills.jsx
import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  const [skillsData, setSkillsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://sarvesh-portfolio.gt.tc/wp-json/mobile/v1/skills")
      .then((res) => res.json())
      .then((data) => {
        setSkillsData(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching skills:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section
        id="skills"
        className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] text-center text-white"
      >
        <p>Loading Skills...</p>
      </section>
    );
  }

  // First item (id: 62) contains section title & content
  const sectionData = skillsData.length > 0 ? skillsData[0] : null;

  return (
    <section
      id="skills"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      {sectionData && (
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {sectionData.title}
          </h2>
          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
          <p
            className="text-gray-400 mt-4 text-lg font-semibold"
            dangerouslySetInnerHTML={{ __html: sectionData.content }}
          />
        </div>
      )}

      {/* Skill Categories */}
      <div className="flex flex-wrap gap-1 lg:gap-5 py-10 justify-between">
        {skillsData.map((category) =>
          category.other_fields?.skills?.length ? (
            <div
              key={category.id}
              className="bg-gray-900 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[100%] rounded-2xl border border-white 
              shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
            >
              {/* Skill Items */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                  {category.other_fields.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center space-x-2 bg-transparent border-2 border-gray-700 rounded-3xl py-2 px-2 sm:py-2 sm:px-2 text-center"
                    >
                      <img
                        src={skill.image}
                        alt={`${skill.name} logo`}
                        className="w-6 h-6 sm:w-8 sm:h-8"
                      />
                      <span className="text-xs sm:text-sm text-gray-300">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
            </div>
          ) : null
        )}
      </div>
    </section>
  );
};

export default Skills;
