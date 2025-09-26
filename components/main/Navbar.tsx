"use client";

import Image from "next/image";
import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";


const Socials = [
  { name: "LinkedIn", src: "/linkedin.png", link: "https://www.linkedin.com/in/username/" },
  { name: "GitHub", src: "/github.png", link: "https://github.com/username" },
  { name: "Discord", src: "/discord.png", link: "https://discord.com/users/username" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-[9999] px-5 md:px-10">
      <div className="w-full h-full flex items-center justify-between m-auto">
        {/* Logo */}
        <a href="#about-me" className="flex items-center z-[9999]">
          <Image
            src="/NavLogo.png"
            alt="logo"
            width={70}
            height={70}
            className="cursor-pointer hover:animate-slowspin"
          />
          <span className="font-bold ml-3 hidden md:block text-gray-300">
            Nourhan
          </span>
        </a>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center justify-between w-[500px] h-auto border border-[#7042f861] bg-[#0300145e] px-6 py-2 rounded-full text-gray-200 z-[9999]">
          <a href="#about-me" className="cursor-pointer hover:text-purple-500 transition-colors">About me</a>
          <a href="#skills" className="cursor-pointer hover:text-purple-500 transition-colors">Skills</a>
         
          <a href="#projects" className="cursor-pointer hover:text-purple-500 transition-colors">Projects</a>
           <a href="#contact" className="cursor-pointer hover:text-purple-500 transition-colors">Contact Me</a>

        </div>

        {/* Social Icons Desktop */}
        <div className="hidden md:flex flex-row gap-5 z-[9999]">
          {Socials.map((social) => (
            <a
              href={social.link}
              key={social.name}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer hover:scale-110 transition-transform"
            >
              <Image src={social.src} alt={social.name} width={26} height={26} />
            </a>
          ))}
        </div>

        {/* Hamburger Mobile */}
        <div className="md:hidden flex items-center z-[9999]">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX className="w-6 h-6 text-gray-300" /> : <HiMenu className="w-6 h-6 text-gray-300" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-[65px] left-0 w-full bg-[#030014cc] backdrop-blur-md flex flex-col items-center py-5 gap-4 z-[10000]"
          >
            <a href="#about-me" className="text-gray-200 hover:text-purple-500 transition-colors" onClick={() => setMenuOpen(false)}>About me</a>
            <a href="#skills" className="text-gray-200 hover:text-purple-500 transition-colors" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" className="text-gray-200 hover:text-purple-500 transition-colors" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact" className="text-gray-200 hover:text-purple-500 transition-colors" onClick={() => setMenuOpen(false)}>Contact Me</a>

            <div className="flex flex-row gap-5 mt-2">
              {Socials.map((social) => (
                <a
                  href={social.link}
                  key={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => setMenuOpen(false)}
                >
                  <Image src={social.src} alt={social.name} width={24} height={24} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
