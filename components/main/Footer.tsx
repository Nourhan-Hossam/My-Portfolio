"use client";
import React from "react";
import { RxDiscordLogo, RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full py-6 bg-transparent text-gray-200 flex flex-col items-center justify-center z-index-999">
      {/* Social Icons */}
      <div className="flex flex-row gap-6 mb-4">
        <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
          <FaYoutube size={24} className="hover:text-purple-500 transition-colors" />
        </a>
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
          <RxGithubLogo size={24} className="hover:text-purple-500 transition-colors" />
        </a>
        <a href="https://discord.com/" target="_blank" rel="noopener noreferrer">
          <RxDiscordLogo size={24} className="hover:text-purple-500 transition-colors" />
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
          <RxLinkedinLogo size={24} className="hover:text-purple-500 transition-colors" />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-sm text-gray-400">
        &copy; 2025 Nourhan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
