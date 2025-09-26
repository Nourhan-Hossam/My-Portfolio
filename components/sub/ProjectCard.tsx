"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  liveDemo?: string; // optional
};

const ProjectCard = ({ src, title, description, liveDemo }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        rotate: 1,
        boxShadow: "0px 15px 30px rgba(128, 0, 255, 0.4)",
      }}
      transition={{ duration: 0.3 }}
      className="bg-transparent border border-white/20 rounded-xl overflow-hidden flex flex-col h-full relative cursor-pointer backdrop-blur-md"
    >
      <motion.div
        className="w-full h-48 relative overflow-hidden"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
      >
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover"
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-black/10 opacity-0"
          whileHover={{ opacity: 0.3 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      <div className="p-5 flex flex-col flex-1 relative z-10">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300 text-sm flex-1">{description}</p>
        {liveDemo && (
          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-center bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium py-2 px-4 rounded-full hover:scale-105 transition-transform"
          >
            Live Demo
          </a>
        )}
      </div>

      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-purple-600/10 to-transparent opacity-0 rounded-xl"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default ProjectCard;
