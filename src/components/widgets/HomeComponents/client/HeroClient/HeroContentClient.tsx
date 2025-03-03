'use client';

import { motion } from "framer-motion";
import AnimatedText from "./AnimatedTextClient";
import AnimatedButton from "./AnimatedButtonClient";

const HeroContent = () => {
  return (
    <div className="w-full lg:w-1/2 lg:px-0">
      <div className="flex items-center gap-4 mb-4">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "36px" }}
          transition={{ duration: 0.8 }}
          className="w-1 bg-[#E31E24]"
        />
        <AnimatedText
          text="Welcome to Grace Contracting & Exterior"
          className="text-white uppercase lg:text-lg text-[12.5px] tracking-[4px] font-bold text-left"
          delay={0.3}
        />
      </div>

      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white text-3xl md:text-[26px] lg:text-6xl font-bold mb-8 text-left"
        >
          Your Trusted Partner for{" "}
          <span className="text-white">
            Contracting & Exterior Solutions
          </span>
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="flex gap-4"
      >
        <AnimatedButton href="/get-a-quote" variant="primary" delay={0.9}>
          GET A QUOTE
        </AnimatedButton>
        <AnimatedButton href="/contact-us" variant="secondary" delay={1.1}>
          CONTACT US
        </AnimatedButton>
      </motion.div>
    </div>
  );
};

export default HeroContent;