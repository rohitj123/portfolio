import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../assets/assets";
import ProjectCard from "./ProjectCard";
import { FaArrowRight } from "react-icons/fa";

const Projects = () => {
  const projectsPerPage = 3;
  const [visibleCount, setVisibleCount] = useState(projectsPerPage);

  // Reveal the next group of projects on each click.
  const handleViewMore = () => {
    setVisibleCount((prevCount) => prevCount + projectsPerPage);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="projects"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6 ">
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple">Projects</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          A selection of my recent work.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl m-auto max-auto">
          {/* Projects Card */}
          {projects.slice(0, visibleCount).map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        {visibleCount < projects.length && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={handleViewMore}
              className="inline-flex items-center px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300"
            >
              <span>View More Projects</span>
              <FaArrowRight className="ml-2" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Projects;
