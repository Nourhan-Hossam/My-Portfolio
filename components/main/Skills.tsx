"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Frontend_skill,
  Full_stack,
  Skill_data,
} from "@/constants";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";

const skillGroups = [
  { name: "General", skills: Skill_data },
  { name: "Frontend", skills: Frontend_skill },
  { name: "Full Stack", skills: Full_stack },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden pb-10 py-20"
      style={{ transform: "scale(0.9)" }}
    >
      <SkillText />

      {skillGroups.map((group, gIndex) => (
        <div
          key={gIndex}
          className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center z-10 relative"
        >
          {group.skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2 }}
              className="relative flex flex-col items-center cursor-pointer group"
            >
              <SkillDataProvider
                src={skill.Image}
                width={skill.width}
                height={skill.height}
                index={index}
              />
            
              <span className="absolute bottom-[-25px] text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity">
                {skill.skill_name}
              </span>
            </motion.div>
          ))}
        </div>
      ))}

    
      <div className="w-full h-full absolute top-0 left-0">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/cards-video.webm"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
