import HeroImage from "@/public/Images/HomeSectionImages/HeroSectionImages/Hero.jpeg";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="w-full">
      <div
        style={{
          backgroundImage: `url(${HeroImage.src})`,
        }}
        className="relative md:bg-[left_bottom] bg-[bottom] bg-cover h-screen w-full mx-0"
      >
        <div className="absolute inset-0 bg-gradient-to-l from-[#031119]/80 via-[#031119]/50 to-transparent"></div>

        {/* Content positioned over the image */}
        <div className="absolute inset-0 max-w-[1920px] mx-auto flex flex-col justify-center items-start px-8 md:px-16 lg:items-end lg:pr-24">
          <div className="w-full lg:w-1/2 lg:px-0">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-1 h-9 bg-white"></div>
              <p className="text-white uppercase lg:text-lg text-[12.5px] tracking-[4px] font-bold text-left">
                Welcome to Singh Contracting & Exterior
              </p>
            </div>
            <h1 className="text-white text-3xl md:text-[26px] lg:text-6xl font-bold mb-8 text-left">
              Your Trusted Partner for Contracting & Exterior Solutions
            </h1>
            <div className="flex gap-4">
              <Link href="/get-a-quote" className="bg-[#0F618F] text-sm text-white font-bold hover:bg-[#F3ECF2] hover:text-black transition-all duration-500 lg:px-6 lg:py-2.5 py-2.5 px-4 rounded-full">
                GET A QUOTE
              </Link>
              <Link href="/contact-us" className="bg-[#F3ECF2] text-sm hover:bg-[#0F618F] font-bold hover:text-white text-black transition-all duration-500 lg:px-6 lg:py-2.5 py-2.5 px-4 rounded-full">
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
