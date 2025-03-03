import HeroImage from "@/public/Images/HomeSectionImages/ServicesImages/Home.jpeg";
import { ServiceItems } from "@/components/utils/ServicesItems";
import Image from "next/image";
import ServiceItemsComponent from "@/components/widgets/HomeComponents/data/ServiceItems";
const Services = () => {
  return (
    <section
      style={{
        backgroundImage: `url(${HeroImage.src})`,
      }}
      className="min-h-screen xl:pb-20 pb-16 relative bg-no-repeat bg-fixed bg-[center] w-full bg-cover"
    >
      <div className="absolute inset-0 bg-[#031119] top-0 opacity-80"></div>
      <div className="flex flex-col items-center justify-center relative z-20 px-4">
        <Image
          priority
          width="273"
          height="300"
          src="https://singhexterior.ca/wp-content/uploads/2023/10/singh-logo-white-273x300.png"
          alt="banner-3"
          className="mt-20 sm:mt-40 w-16 sm:w-20"
        />
        <div>
          <h1 className="text-white text-base sm:text-lg tracking-[3px] mt-4 sm:mt-5 font-bold uppercase text-center">
            Our Services
          </h1>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mx-auto container px-2 sm:px-6 md:px-20 lg:px-32 relative w-full z-20 mt-5">
        {ServiceItems.map((item) => (
          <ServiceItemsComponent key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Services;
