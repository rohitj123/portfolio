import React from "react";
import { motion } from "framer-motion";
import { education } from "../assets/assets";

const Work = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="education"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple">Education</span>
        </h2>
        {/* <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          My professional journey so far
        </p> */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {education.map((data, index) => (
              <div
                key={index}
                className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-0.5 before:h-full before:bg-purple cursor-pointer hover:-translate-y-2 transition-all duration-300"
              >
                {/* Timeline dot */}
                <div className="absolute -left-2 top-0 w-6 h-6 rounded-full bg-purple"></div>

                {/* box */}
                <div className="bg-dark-300 rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-between sm:items-start gap-2 mb-2">
                    <h3 className="text-xl font-semibold">{data.education}</h3>
                    <span className="px-3 py-1 bg-purple/20 text-purple rounded-full text-xs md:text-sm">
                      {data.duration}
                    </span>
                    <span className="px-3 py-1 bg-purple/20 text-purple rounded-full text-xs md:text-sm">
                      CGPA : {data.cgpa}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-2">{data.universityname}</p>
                  <p className="text-gray-300">{data.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Work;
