import HeroImage from "@/public/Images/HomeSectionImages/ServicesImages/Home.jpeg";
import { ServiceItems } from "@/components/utils/ServicesItems";
import ServiceItemsComponent from "./client/servicesClient/ServicesAnimation";
import ServicesHeader from "./client/servicesClient/ServiceHeaderAnimation";

const Services = () => {
  return (
    <section
      style={{
        backgroundImage: `url(${HeroImage.src})`,
      }}
      className="min-h-screen xl:pb-20 pb-16 relative bg-no-repeat bg-fixed bg-[center] w-full bg-cover"
    >
      <div className="absolute inset-0 bg-black/90 top-0"></div>
      
      {/* Services Header */}
      <ServicesHeader />

      {/* Services Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mx-auto container px-4 sm:px-6 md:px-20 lg:px-32 relative w-full z-20 mt-16">
        {ServiceItems.map((item) => (
          <ServiceItemsComponent key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Services;
