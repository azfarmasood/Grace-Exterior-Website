'use client';

import { motion } from "framer-motion";
import Link from "next/link";

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  delay: number;
}

const FooterLink = ({ href, children, delay }: FooterLinkProps) => {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Link 
        href={href} 
        className="text-gray-600 hover:text-[#E31E24] transition-colors duration-300"
      >
        {children}
      </Link>
    </motion.li>
  );
};

export default FooterLink;