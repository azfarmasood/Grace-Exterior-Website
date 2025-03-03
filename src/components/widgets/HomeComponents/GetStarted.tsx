import leftShape2 from "@/public/Images/HomeSectionImages/GetStarted/left-side-shape2.png";
import rightShape from "@/public/Images/HomeSectionImages/GetStarted/triangle-roof-bg-image-2.png";
import Image from "next/image";

const GetStartedSection = () => {
  return (
    <section className="relative">
      <div
        style={{
          backgroundImage: `url(${leftShape2.src})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "-5% center",
          backgroundSize: "30% auto",
          transform: "none",
        }}
        className="bg-[#020617] lg:h-[70vh] md:h-[90vh] relative overflow-hidden"
      >
        <div className="container mx-auto flex flex-col lg:flex-row items-start py-10 md:py-20 relative z-20 px-4 md:px-6">
          <div className="w-full lg:w-1/2 px-4 md:px-10 lg:px-4 mb-10 lg:mb-0">
            <h2 className="text-white text-base md:text-lg tracking-widest font-bold mb-3 md:mb-4">
              GET STARTED
            </h2>
            <h1 className="text-white text-3xl md:text-[40px] lg:text-[45px] font-bold leading-tight mb-4 md:mb-6 max-w-3xl">
              Ready to enhance your commercial, multi-family and residential
              property?
            </h1>
            <p className="text-white text-sm md:text-base mb-6 md:mb-8 max-w-2xl">
              Contact Singh Contracting & Exterior today for a consultation. Let
              us be your trusted partner in contracting & exterior solutions.
            </p>
            <button className="bg-white text-slate-950 px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold tracking-wider text-sm hover:bg-slate-100 transition-colors">
              GET A QUOTE
            </button>
          </div>
          <div className="flex-1 w-full flex justify-center lg:justify-end items-start">
            <Image
              src={rightShape}
              alt="right-shape"
              width={800}
              height={600}
              className="w-auto h-auto max-w-[120%] md:max-w-[100%] object-contain mt-0 lg:-mt-20"
              priority
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-[#020617]/70 z-10"></div>
      </div>
    </section>
  );
};

export default GetStartedSection;
