import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const Hero = () => {
  const [state, setState] = useState(0);

  return (
    // motion.div properties for animation
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-20 pb-16 bg-linear-to-r from-dark-100 via-dark-300 to-dark-100"
    >
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* left side content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-purple">Rohit Jain</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 typewriter">
            MERN Stack Developer | Full-Stack Developer
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            I build modern, responsive, and user-friendly web applications using
            MongoDB, Express.js, React.js, and Node.js
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:flex-wrap">
            <a
              href="#projects"
              className="px-6 py-3 text-center bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300"
            >
              View Work
            </a>
            <a
              href="/rohit-resume.pdf"
              download="Rohit-Jain-Resume.pdf"
              className="px-6 py-3 text-center border border-purple rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-3 text-center bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* right side image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-linear-to-r from-purple to-pink opacity-70">
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration:4,
                  repeat:Infinity,
                  repeatType:"loop",
                  ease:"easeInOut"
                }}
                className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 "
                src={assets.profileImg}
                alt="Profile"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
