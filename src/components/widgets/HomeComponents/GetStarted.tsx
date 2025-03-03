import leftShape2 from "@/public/Images/HomeSectionImages/GetStarted/left-side-shape2.png";
import GetStartedContent from "./client/GetStartedClient/GetStartedClient";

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
        className="bg-black lg:h-[70vh] md:h-[90vh] relative overflow-hidden"
      >
        <GetStartedContent />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/70 z-10"></div>
      </div>
    </section>
  );
};

export default GetStartedSection;
