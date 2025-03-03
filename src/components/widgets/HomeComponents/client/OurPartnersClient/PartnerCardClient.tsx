'use client';

import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";

interface PartnerCardProps {
  imageSrc: string | StaticImageData;
  delay: number;
  className?: string;
}

const PartnerCard = ({ imageSrc, delay, className = "" }: PartnerCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`p-6 md:p-12 ${className}`}
    >
      <div className="flex items-center justify-center h-full">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          <Image
            className="max-w-full opacity-50 w-[70%] md:w-[75%] transition-all duration-300 hover:opacity-100 mx-auto"
            alt="Partner Logo"
            src={imageSrc}
            width={500}
            height={500}
            style={{ objectFit: 'contain' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PartnerCard;