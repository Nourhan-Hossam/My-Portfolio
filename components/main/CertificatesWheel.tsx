"use client";
import React, { useState, useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";

const certificates = [
  { image: "/software.jfif", title: "Software Engineering" },
  { image: "/web-front-end.jpg", title: "Web Front-End" },
  { image: "/front-end.jfif", title: "Advanced Front-End" },
  { image: "/javascript.jpg", title: "JavaScript Mastery" },
  { image: "/learn html and css.jpg", title: "HTML & CSS Basics" },
  { image: "/meta.jpg", title: "Meta Front-End" },
  { image: "/Ai.jfif", title: "AI Certificate" },
];

const CertificatesWheel: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const controls = useAnimationControls();

  useEffect(() => {
    controls.start({
      rotate: 360,
      transition: { duration: 50, repeat: Infinity, ease: "linear" },
    });
  }, [controls]);

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center bg-none overflow-hidden px-4">
     
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-15 text-center">
        My Certificates
      </h1>

      
      <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px]">
        <motion.div
          className="absolute w-full h-full"
          animate={controls}
          style={{ transformOrigin: "center center" }}
        >
          {certificates.map((cert, index) => {
            const angle = (360 / certificates.length) * index;
            const radius = 110; // موبايل
            const radiusSm = 150; // تابلت
            const radiusMd = 200; // لاب

            const screenWidth =
              typeof window !== "undefined" ? window.innerWidth : 1024;

            const radiusValue =
              screenWidth < 640
                ? radius
                : screenWidth < 1024
                ? radiusSm
                : radiusMd;

            const x = radiusValue * Math.cos((angle * Math.PI) / 180);
            const y = radiusValue * Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={index}
                className="absolute flex items-center justify-center"
                style={{
                  left: `calc(50% + ${x}px - 50px)`,
                  top: `calc(50% + ${y}px - 35px)`,
                }}
              >
                <motion.div
                  className="w-[90px] h-[70px] sm:w-[120px] sm:h-[90px] md:w-[150px] md:h-[110px] rounded-lg shadow-lg border border-white/10 bg-gray-800/70 cursor-pointer overflow-hidden"
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedImage(cert.image)}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain rounded-md"
                  />
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            src={selectedImage}
            alt="Certificate Preview"
            className="max-w-[95%] max-h-[90%] rounded-xl shadow-2xl"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      )}
    </div>
  );
};

export default CertificatesWheel;
