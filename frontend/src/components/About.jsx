import React from "react";
import { motion } from "framer-motion";
import { aboutInfo, assets } from "../assets/assets";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          About <span className="text-purple">Me</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know about me
        </p>

        {/* Image + My journey */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 justify-center">
          {/* image */}
          <div className="w-full max-w-md md:w-1/3 rounded-2xl overflow-hidden h-80 sm:h-105 md:h-125">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full h-full object-cover"
              src={assets.profileImg}
              alt="Profile"
            />
          </div>
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            className="w-full md:w-1/2"
          >
            <div className="rounded-2xl p-0 sm:p-4 md:p-8">
              <p className="text-gray-300 mb-6">
                I am a passionate software developer and technology enthusiast
                with a strong interest in full-stack web development. I enjoy
                building practical applications that solve real-world problems
                and continuously improving my programming and problem-solving
                skills.
              </p>
              <p className="text-gray-300 mb-12">
                I have experience working with the MERN stack, JavaScript, HTML,
                CSS, Bootstrap, MySQL, and other development technologies. I am
                always eager to learn new technologies and take on challenging
                projects.
              </p>

              {/* Cards */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="text-purple text-4xl mb-4">
                      <data.icon />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{data.title}</h3>
                    <p className="text-gray-400">{data.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
