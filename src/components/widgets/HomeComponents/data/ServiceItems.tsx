import { ServiceItemsProps } from "@/components/types/Services";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const ServiceItemsComponent = ({title, description, image, alt, href}: ServiceItemsProps) => {
  return (
    <div className="border border-[rgba(237_237_237_0.44)] p-6 sm:p-8 lg:p-10 lg:pb-6 flex flex-col min-h-[350px]">
      <div className="flex-grow">
        <Image src={image} alt={alt} className="w-10 mb-8" />
        <h2 className="text-white font-medium text-xl sm:text-[26px] mb-4">
          {title}
        </h2>
        <p className="text-white text-[14px] sm:text-base mt-3 sm:mt-5 whitespace-normal font-medium">
          {description}
        </p>
      </div>
      <div className="pt-6 sm:pt-8 flex items-center gap-4 mt-auto">
        <Link
          href={href}
          className="text-sm uppercase font-medium text-white hover:underline cursor-pointer"
        >
          Learn more
        </Link>
        <FaArrowRight className="text-white w-3 h-3 sm:w-4 sm:h-4" />
      </div>
    </div>
  );
};

export default ServiceItemsComponent;
