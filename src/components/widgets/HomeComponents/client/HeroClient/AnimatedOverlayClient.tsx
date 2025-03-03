'use client';

import { motion } from "framer-motion";

const AnimatedOverlay = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/50 to-transparent"
    />
  );
};

export default AnimatedOverlay;