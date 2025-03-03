'use client';

import { motion } from "framer-motion";

const AboutContent = () => {
  return (
    <div className="box-border content-start flex-wrap relative w-full flex p-0 m-0">
      {/* Title Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full relative mb-5"
      >
        <div className="flex items-center gap-4 mb-4">
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "36px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="w-1 bg-[#E31E24]"
          />
          <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-[46px] font-bold">
            About Grace Exterior
          </h2>
        </div>
      </motion.div>

      {/* Main Description */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full relative mb-8"
      >
        <div>
          <p>
            At Grace Exterior, we believe in transforming houses into dream homes. With our expertise in stucco and exterior solutions, we deliver exceptional craftsmanship that enhances both the beauty and durability of your property. Our commitment to excellence and attention to detail sets us apart in the industry.
          </p>
        </div>
      </motion.div>

      {/* Divider */}
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full relative mb-8"
      >
        <div className="flex">
          <span className="border-t border-[#E31E24]/20 flex m-0 w-full"></span>
        </div>
      </motion.div>

      {/* Two Column Section */}
      <section className="w-full mt-0 mb-0">
        <div className="flex relative flex-col md:flex-row gap-8">
          {/* First Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex min-h-[1px] relative w-full md:w-1/2 mb-6 md:mb-0"
          >
            <div className="w-full">
              <div className="mb-3">
                <span className="text-[#E31E24] font-bold uppercase tracking-[1px] text-[14px]">
                  Expert Craftsmanship
                </span>
              </div>
              <div>
                <p>
                  Our skilled artisans at Grace Exterior bring years of expertise to every project. We specialize in premium stucco applications and exterior finishes, ensuring your home stands out with both elegance and durability. You dream it, we build it - that{"'"}s our promise.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Second Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex min-h-[1px] relative w-full md:w-1/2"
          >
            <div className="w-full md:ml-[20px]">
              <div className="mb-3">
                <span className="text-[#E31E24] font-bold uppercase tracking-[1px] text-[14px]">
                  Quality Guaranteed
                </span>
              </div>
              <div>
                <p>
                  Grace Exterior is synonymous with quality and reliability. We use only the finest materials and advanced techniques to ensure your exterior renovation not only looks beautiful but stands the test of time. Our commitment to excellence makes us the trusted choice for homeowners.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutContent;