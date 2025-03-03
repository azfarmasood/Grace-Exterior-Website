'use client';

import { motion } from "framer-motion";
import { FaTools } from "react-icons/fa";

const ServicesHeader = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center relative z-20 px-4 pt-20 md:pt-28"
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-[#E31E24] p-5 rounded-full mb-6"
      >
        <FaTools className="text-white w-10 h-10 sm:w-12 sm:h-12" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h1 className="text-white text-2xl sm:text-3xl tracking-[3px] mt-4 sm:mt-5 font-bold uppercase text-center">
          Our Services
        </h1>
      </motion.div>
    </motion.div>
  );
};

export default ServicesHeader;