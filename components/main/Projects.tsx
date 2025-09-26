"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../sub/ProjectCard";

const projects = [
  {
    src: "/car website.png",
    title: "Modern Next.js Portfolio",
    description: "Designed with HTML, CSS, and JavaScript, fully responsive across devices with smooth UI interactions.",
    category: "Web",
    liveDemo: "https://nourhan-hossam.github.io/Responsive-car-website/"
  },
  {
    src: "/juicy.png",
    title: "Interactive Website Cards",
    description: "A clean and modern landing page built with HTML, CSS, and JavaScript, designed to showcase content effectively and provide a smooth user experience.",
    category: "Web",
    liveDemo: "https://nourhan-hossam.github.io/landing-page/"
  },
  {
    src: "/login.png",
    title: "Login Page",
    description: "Simple login form built with HTML and CSS focusing on accessibility and minimal design.",
    category: "App",
    liveDemo: "https://nourhan-hossam.github.io/login-page/"
  },
  {
    src: "/travel wepsite.png",
    title: "Travel Website",
    description: "Crafted with HTML, CSS, and JavaScript to showcase travel destinations in a clean, responsive design.",
    category: "App",
    liveDemo: "https://nourhan-hossam.github.io/travel/"
  },
  {
    src: "/stuning website.png",
    title: "Stunning Website",
    description: "Built with HTML, CSS, and Spline to integrate 3D elements, creating an interactive and modern landing page.",
    category: "Web",
    liveDemo: "https://nourhan-hossam.github.io/Stunning-3D-Website/"
  },
  {
    src: "/calc.png",
    title: "Calculator App",
    description: "Simple calculator UI.",
    category: "App",
    liveDemo: "https://example.com/calc"
  },
  {
    src: "/dashboard.png",
    title: "Admin Dashboard",
    description: "An interactive dashboard that displays user data clearly, featuring charts, product lists, and insights on revenue and sales.",
    category: "Dashboard",
    liveDemo: "https://nourhan-hossam.github.io/dashboard/"
  },
  {
    src: "/tic-tac.png",
    title: "Tic Tac Toe",
    description: "Small fun game.",
    category: "Game",
    liveDemo: "https://example.com/tictac"
  },
  {
    src: "/music.png",
    title: "Music Player",
    description: "Interactive music player built using HTML, CSS, and JavaScript for audio playback features.",
    category: "App",
    liveDemo: "https://nourhan-hossam.github.io/musicPlayer-CodeAlpha/"
  },
  {
    src: "/weather.png",
    title: "Weather App",
    description: "Built with HTML, CSS, and JavaScript (Fetch API) to fetch and display live weather updates.",
    category: "App",
    liveDemo: "https://nourhan-hossam.github.io/portfolio_project/"
  },
  {
    src: "/avatar.jfif",
    title: "Avatar Generator",
    description: "Generate avatars easily.",
    category: "App",
    liveDemo: "https://example.com/avatar"
  },
  {
    src: "/learn.jfif",
    title: "Learning Platform",
    description: "Educational platform UI.",
    category: "Web",
    liveDemo: "https://example.com/learn"
  }
];


const categories = ["All", "Web", "App", "Dashboard", "Game"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="relative py-20 z-[50]" id="projects">
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center py-10 relative z-[50]">
        My Projects
      </h1>

      {/* Filter Buttons */}
      <div className="flex gap-4 mb-10 flex-wrap justify-center relative z-[50]">
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setActiveCategory(category)}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className={`px-6 py-2 rounded-full text-white font-medium transition cursor-pointer ${
              activeCategory === category
                ? "bg-gradient-to-r from-purple-500 to-cyan-500"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-5 md:px-10 relative z-[50]">
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title + index}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard
                src={project.src}
                title={project.title}
                description={project.description}
                liveDemo={project.liveDemo}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
