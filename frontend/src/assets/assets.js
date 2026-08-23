import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
} from "react-icons/fa";

import profileImg from "../assets/profile.avif";
import projectImg1 from "../assets/project1.png";
import projectImg2 from "../assets/project2.png";
import projectImg3 from "../assets/project3.png";
import projectImg4 from "../assets/project4.png";
import projectImg5 from "../assets/project5.png";
import projectImg6 from "../assets/project6.png";
import projectImg7 from "../assets/project7.PNG";

export const assets = {
  profileImg,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "HTML", "CSS", "Tailwind CSS", "JavaScript"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description: "Creating robust server-side applications and RESTful APIs.",
    tags: ["Node.js", "Express"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing and optimizing databases for performance and scalability.",
    tags: ["MongoDB", "MySQL"],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    description: "Deploying and managing applications in cloud environments.",
    tags: ["Render", "Vercel"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Essential tools and technologies I use in my development workflow.",
    tags: ["Git & GitHub"],
  },
  {
    title: "Others",
    icon: FaMobileAlt,
    description: "",
    tags: ["Java", "DSA", "DBMS"],
  },
];

export const projects = [
  {
    title: "Expense Tracker",
    description:
      "An expense tracker helps you record, organize, and understand your spending. It makes it easier to spot spending patterns, control unnecessary costs, and work toward savings goals.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "https://expense-tracker-web-gh0e.onrender.com/login",
    code: "https://github.com/rohitj123/ExpenseTracker.git",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Tailwind CSS", "Framer Motion", "React.js", "Express.js", "nodemailer"],
    icons: [FaReact, FaCloud],
    demo: "https://portfolio-frontend-3hmz.onrender.com",
    code: "https://github.com/rohitj123/portfolio.git",
    
  },
  {
    title: "Movie Finder", 
    description:
      "A movie finder app that lets users search for films, explore details, ratings, release dates, and posters using a movie database API.",
    image: projectImg5,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "",
    code: "https://github.com/rohitj123/Movie-Finder.git",
  },
  {
    title: "Wheather Forecast", 
    description:
      "A responsive weather forecast app that displays real-time conditions, temperature, humidity, wind speed, and upcoming forecasts for any city.",
    image: projectImg6,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "",
    code: "https://github.com/rohitj123/weather-forecast.git",
  },
  {
    title: "Amazon Clone", 
    description:
      "An Amazon-inspired e-commerce website built with HTML and CSS, featuring a responsive layout, navigation bar, product sections, and shopping interface design.",
    image: projectImg2,
    tech: ["HTML", "CSS"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "",
    code: "https://github.com/rohitj123/amazon-clone.git",
  },
  {
    title: "Mangalayatan University Portal Clone", 
    description:
      "A clone of the Manglayatan University portal, built with HTML and CSS, academic information sections, notices, and a polished university-style interface.",
    image: projectImg3,
    tech: ["HTML", "CSS"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "",
    code: "https://github.com/rohitj123/muportalclone.git",
  },
  {
    title: "Personal Portfolio", 
    description:
      "A personal portfolio to showcase projects, skills.",
    image: projectImg7,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "",
    code: "https://github.com/rohitj123/Personal-Portfolio.git",
  }
];

export const workData = [
  {
    role: "MERN Stack Intern",
    company: "CodeSquadz",
    duration: "June 2026 - July 2026",
    description:
      "During my internship, I worked on web development projects and gained practical experience with frontend and backend development, REST APIs, databases, React components, and full-stack application development.",
    color: "purple",
  },
  // {
  //   role: "Web Developer",
  //   company: "Digital Solutions LLC",
  //   duration: "2018 - 2020",
  //   description:
  //     "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
  //   color: "pink"
  // },
  // {
  //   role: "Junior Developer",
  //   company: "StartUp Ventures",
  //   duration: "2016 - 2018",
  //   description:
  //     "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
  //   color: "blue"
  // }
];
export const education = [
  {
    education: "MCA : Master of Computer Application",
    universityname: "Sharda University",
    duration: "2025 - 2027",
    cgpa: "8.43",
    description:
      "Focused on software development, web technologies, DBMS, computer networks, and programming. , Developed practical projects using MERN Stack and other technologies.",
    color: "purple",
  },
  {
    education: "BCA : Bachelor of Computer Application",
    universityname: "Mangalayatan University",
    duration: "2022 - 2025",
    cgpa: "8.99",
    description:
      "Built a strong foundation in programming, databases, software development, and computer fundamentals. , Worked on academic and personal software projects.",
    color: "purple",
  },
];
