"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col-reverse lg:flex-row items-center justify-center px-6 sm:px-10 lg:px-20 mt-20 sm:mt-28 lg:mt-40 w-full z-[20] gap-10 lg:gap-20"
    >
      
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-center lg:text-start">
       
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[10px] border border-[#7042f88b] opacity-[0.9] flex items-center justify-center lg:justify-start mx-auto lg:mx-0"
        >
          <SparklesIcon className="text-[#b49bff] mr-[8px] h-5 w-5" />
          <h1 className="Welcome-text text-[12px] sm:text-[14px]">
            Front-End Developer Portfolio
          </h1>
        </motion.div>

      
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-[600px] w-full h-auto mx-auto lg:mx-0"
        >
          <span>
            Providing
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {" "}
              the best{" "}
            </span>
            project experience
          </span>
        </motion.div>

       
        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base sm:text-lg text-gray-400 my-5 max-w-[600px] mx-auto lg:mx-0"
        >
          Hi, I&apos;m <span className="text-white font-semibold">Nourhan Hossam</span>, 
          a Front-End Developer with experience in building modern, responsive, and user-friendly websites and web applications. 
          I enjoy creating clean and interactive designs. Check out my projects and skills below.
        </motion.p>

      
        <motion.a
          variants={slideInFromLeft(1)}
          href="/Nourhan-Hossam-Elden cv.pdf"
          download="Nourhan-Hossam-Elden cv.pdf"
          className="py-2 px-4 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] mx-auto lg:mx-0"
        >
          Download CV
        </motion.a>
      </div>

      
      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full flex justify-center items-center"
      >
        <Image
          src="/mainIconsdark.svg"
          alt="work icons"
          height={450}
          width={450}
          className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[550px] xl:w-[650px] h-auto"
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
