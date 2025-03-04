import HeroImage from "../../../../public/Images/HomeSectionImages/HeroSectionImages/Hero4.jpeg";
import AnimatedOverlay from "./client/HeroClient/AnimatedOverlayClient";
import HeroContent from "./client/HeroClient/HeroContentClient";

const HeroSection = () => {
  return (
    <section className="w-full">
      <div
        style={{
          backgroundImage: `url(${HeroImage.src})`,
        }}
        className="relative md:bg-[left_bottom] bg-[bottom] bg-cover h-screen w-full mx-0"
      >
        <AnimatedOverlay />

        {/* Content positioned over the image */}
        <div className="absolute inset-0 max-w-[1920px] mx-auto flex flex-col justify-center items-start px-8 md:px-16 lg:items-end lg:pr-24">
          <HeroContent />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
