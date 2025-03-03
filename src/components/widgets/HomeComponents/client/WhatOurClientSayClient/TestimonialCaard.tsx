'use client';

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  title: string;
  content: string;
  delay: number;
}

const TestimonialCard = ({ title, content, delay }: TestimonialCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-black/50 backdrop-blur-sm border-2 border-[#E31E24]/40 p-6 md:p-12 hover:bg-black/70 hover:border-[#E31E24]/60 transition-all duration-300 group"
    >
      <motion.div 
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        className="text-[#E31E24] text-[2.88rem] mb-6 group-hover:scale-110 transition-transform duration-300"
      >
        <Quote className="w-14 h-14" />
      </motion.div>
      <div className="text-white text-[1.38rem] font-semibold mb-6">
        <p>{'"'}{title}{'"'}</p>
      </div>
      <div className="text-white/80 text-[1.1rem] leading-relaxed">
        <p>{content}</p>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;