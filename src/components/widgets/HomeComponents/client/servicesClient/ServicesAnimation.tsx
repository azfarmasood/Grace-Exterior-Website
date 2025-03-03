'use client';

import { ServiceItemsProps } from "@/components/types/Services";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ServiceItemsComponent = ({title, description, image, alt, href}: ServiceItemsProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-black/40 p-6 sm:p-8 lg:p-10 lg:pb-6 flex flex-col min-h-[350px] hover:bg-black/60 transition-all duration-300"
    >
      {/* Border Animation */}
      <div className="absolute inset-0 border border-[#E31E24]/20 group-hover:border-[#E31E24] transition-colors duration-300"></div>
      <div className="absolute inset-0 border border-white/10"></div>
      
      <div className="flex-grow relative z-10">
        <div className="bg-[#E31E24]/10 p-3 rounded-lg w-fit mb-8 group-hover:bg-[#E31E24]/20 transition-colors duration-300">
          <Image src={image} alt={alt} className="w-8 h-8 object-contain" />
        </div>
        <h2 className="text-white font-medium text-xl sm:text-[26px] mb-4">
          {title}
        </h2>
        <p className="text-white/80 text-[14px] sm:text-base mt-3 sm:mt-5 whitespace-normal font-medium">
          {description}
        </p>
      </div>
      <motion.div 
        whileHover={{ x: 10 }}
        className="pt-6 sm:pt-8 flex items-center gap-4 mt-auto group-hover:translate-x-2 transition-transform duration-300 relative z-10"
      >
        <Link
          href={href}
          className="text-sm uppercase font-medium text-[#E31E24] group-hover:text-white transition-colors duration-300"
        >
          Learn more
        </Link>
        <FaArrowRight className="text-[#E31E24] group-hover:text-white w-3 h-3 sm:w-4 sm:h-4 transition-colors duration-300" />
      </motion.div>
    </motion.div>
  );
};

export default ServiceItemsComponent;