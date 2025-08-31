import React, { useEffect, useState } from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import {motion} from 'framer-motion';

const About = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://sarvesh-portfolio.gt.tc/wp-json/mobile/v1/about-us")
      .then((res) => res.json())
      .then((data) => {
        setAboutData(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching About data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-10 text-center text-white">
        <p>Loading About Section...</p>
      </section>
    );
  }

  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name (from API) */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {aboutData?.title}
          </h2>
          {/* Skills with Typing Effect (static for now, or can come from API if added later) */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Wordpress Developer',
                'Laravel Developer',
                'Mern Stack Developer',
                'Coder',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Content (from API with HTML support) */}
          <div
            className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: aboutData?.content }}
          />
          {/* Resume Button (from API) */}
          {aboutData?.other_fields?.resume && (
            <a
              href={aboutData.other_fields.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
              style={{
                background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
              }}
            >
              DOWNLOAD CV
            </a>
          )}
        </div>
        {/* Right Side (Profile Picture from API) */}
       <div className="md:w-1/2 flex justify-center md:justify-end">
      <Tilt
        className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-2xl flex items-center justify-center"
        tiltMaxAngleX={20}
        tiltMaxAngleY={20}
        perspective={1000}
        scale={1.05}
        transitionSpeed={1000}
        gyroscope={true}
      >
        <motion.img
          src={aboutData?.other_fields?.picture}
          alt={aboutData?.title}
          className="w-full h-full object-cover rounded-2xl border border-gray-300 shadow-xl"
          
          // Floating animation loop
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}

          // Hover effect
          whileHover={{ scale: 1.08, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
        />
      </Tilt>
    </div>
      </div>
    </section>
  );
};

export default About;
