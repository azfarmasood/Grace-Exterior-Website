'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import rightShape from "@/public/Images/HomeSectionImages/GetStarted/triangle-roof-bg-image-2.png";

const GetStartedContent = () => {
  return (
    <div className="container mx-auto flex flex-col lg:flex-row items-start py-10 md:py-20 relative z-20 px-4 md:px-6">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full lg:w-1/2 px-4 md:px-10 lg:px-4 mb-10 lg:mb-0"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white text-base md:text-lg tracking-widest font-bold mb-3 md:mb-4"
        >
          GET STARTED
        </motion.h2>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white text-3xl md:text-[40px] lg:text-[45px] font-bold leading-tight mb-4 md:mb-6 max-w-3xl"
        >
          Ready to Transform Your Property{"'"}s Exterior?
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/80 text-sm md:text-base mb-6 md:mb-8 max-w-2xl"
        >
          Contact Grace Exterior today for a consultation. Let us bring your vision to life with our expert stucco and exterior solutions. You dream it, we build it.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/get-a-quote">
            <button className="bg-[#E31E24] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold tracking-wider text-sm hover:bg-black transition-all duration-300 transform hover:scale-105">
              GET A QUOTE
            </button>
          </Link>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 w-full flex justify-center lg:justify-end items-start"
      >
        <Image
          src={rightShape}
          alt="Grace Exterior"
          width={800}
          height={600}
          className="w-auto h-auto max-w-[120%] md:max-w-[100%] object-contain mt-0 lg:-mt-20 hover:scale-105 transition-transform duration-500"
          priority
        />
      </motion.div>
    </div>
  );
};

export default GetStartedContent;