import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const links = [
  ["Home", "#home"], ["About", "#about"], ["Skills", "#skills"],
  ["Projects", "#projects"], ["Experience", "#experience"],
  ["Education", "#education"], ["Contact", "#contact"],
];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed z-50 w-full bg-dark-100/90 px-4 py-3 shadow-lg backdrop-blur-sm sm:px-8 sm:py-4">
      <div className="container mx-auto flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold text-white sm:text-3xl" onClick={() => setShowMenu(false)}>
          Rohit<span className="text-purple">Jain</span><span className="ml-1 inline-block h-3 w-3 rounded-full bg-purple" />
        </a>
        <div className="hidden h-7 gap-5 lg:flex xl:gap-8">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="group relative text-white/80 transition hover:text-purple">
              {label}<span className="absolute bottom-1 left-0 h-0.5 w-0 bg-purple transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
        <button type="button" className="text-2xl text-white lg:hidden" aria-label={showMenu ? "Close navigation menu" : "Open navigation menu"} aria-expanded={showMenu} onClick={() => setShowMenu((open) => !open)}>
          {showMenu ? <FaXmark /> : <FaBars />}
        </button>
      </div>
      {showMenu && (
        <div className="container mx-auto mt-3 grid grid-cols-2 gap-2 rounded-lg bg-dark-300 p-3 text-center shadow-xl lg:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setShowMenu(false)} className="rounded-md px-3 py-2 text-white/80 transition hover:bg-dark-400 hover:text-purple">
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
