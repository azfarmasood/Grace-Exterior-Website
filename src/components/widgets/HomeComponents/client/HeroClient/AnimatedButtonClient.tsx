'use client';

import Link from "next/link";
import { motion } from "framer-motion";

interface AnimatedButtonProps {
  href: string;
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
  delay: number;
}

const AnimatedButton = ({ href, variant, children, delay }: AnimatedButtonProps) => {
  const baseClasses = "text-sm font-bold transition-all duration-500 lg:px-6 lg:py-2.5 py-2.5 px-4 rounded-full";
  const variants = {
    primary: "bg-[#E31E24] text-white hover:bg-black hover:text-white",
    secondary: "bg-white text-black hover:bg-[#E31E24] hover:text-white"
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <Link href={href} className={`${baseClasses} ${variants[variant]}`}>
        {children}
      </Link>
    </motion.div>
  );
};

export default AnimatedButton;