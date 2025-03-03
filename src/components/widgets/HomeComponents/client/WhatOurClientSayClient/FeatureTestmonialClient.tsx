'use client';

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import WhatOurClientsSayImage from "@/public/Images/HomeSectionImages/WhatOurClientSay/WhatOurClientSay.jpeg";

const FeaturedTestimonial = () => {
  return (
    <div className="relative w-full flex flex-col md:flex-row">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 min-h-[24rem]"
      >
        <div 
          style={{
            backgroundImage: `url(${WhatOurClientsSayImage.src})`,
          }} 
          className="bg-cover bg-center h-full min-h-[24rem] relative"
        >
          <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors duration-300"></div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2"
      >
        <div className="content-center items-center flex-wrap min-h-[24rem] relative w-full flex bg-black/50 backdrop-blur-sm border-2 border-[#E31E24]/40 p-6 md:p-12 group hover:border-[#E31E24]/60 transition-all duration-300">
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#E31E24] text-[2.88rem] mb-6 group-hover:scale-110 transition-transform duration-300"
          >
            <Quote className="w-14 h-14" />
          </motion.div>

          <div className="text-white text-[1.38rem] font-semibold mb-6">
            <p>{'"'}Grace Exterior transformed our home beautifully{'"'}</p>
          </div>

          <div className="text-white/80 text-[1.1rem] leading-relaxed">
            <p>
              The attention to detail in their stucco work is remarkable. The team was professional, 
              courteous, and completed the project on time. Our home{"'"}s exterior has never looked better. 
              They truly brought our vision to life!
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FeaturedTestimonial;