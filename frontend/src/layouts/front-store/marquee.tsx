"use client";

import React from "react";
import { motion } from "motion/react";
import { useConfig } from "./provider/config";

export const Marquee = () => {
  const { config } = useConfig();
  return (
    <div className="max-w-3xl sm:mx-auto mx-4">
      <div className="relative overflow-hidden text-primary py-2 rounded-lg font-mono">
        <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div
          className="whitespace-nowrap text-base sm:text-lg"
          initial={{ x: "100%", opacity: 0 }}
          animate={{
            x: "-100%",
            opacity: 1,
          }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            },
            opacity: {
              duration: 1,
              ease: "easeIn",
            },
          }}>
          {config?.marqueeText?.repeat(50)}
        </motion.div>
      </div>
    </div>
  );
};
