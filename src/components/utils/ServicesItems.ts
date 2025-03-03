import ServiceIcon1 from "@/public/Images/HomeSectionImages/ServicesImages/service image1.png";
import ServiceIcon2 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon2.png";
import ServiceIcon3 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon3.svg";
import ServiceIcon4 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon4.png";
import ServiceIcon5 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon5.png";
import ServiceIcon6 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon6.png";
import ServiceIcon7 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon7.svg";
import ServiceIcon8 from "@/public/Images/HomeSectionImages/ServicesImages/ServiceIcon8.png";
import { ServiceItemsProps } from "@/components/types/Services";

export const ServiceItems: ServiceItemsProps[] = [
    {
        title: "Stucco",
        description: "Transform your home's exterior with our premium stucco services. Our expert craftsmen deliver flawless finishes that combine beauty with lasting durability.",
        image: ServiceIcon3,
        alt: "stucco-image",
        href: "/stucco",
    },
    {
        title: "Exterior Finishing",
        description: "Grace Exterior specializes in creating stunning exterior finishes that protect and beautify your home. We bring your vision to life with precision and expertise.",
        image: ServiceIcon2,
        alt: "exterior-image",
        href: "/exterior",
    },
    {
        title: "Roofing",
        description: "Protect your investment with our comprehensive roofing solutions. From repairs to installations, we ensure your roof stands strong against the elements.",
        image: ServiceIcon1,
        alt: "roofing-image",
        href: "/roofing",
    },
    {
        title: "Vinyl Siding",
        description: "Enhance your home's curb appeal with our premium vinyl siding options. Durable, low-maintenance, and available in various styles to match your taste.",
        image: ServiceIcon4,
        alt: "vinyl-siding-image",
        href: "/vinyl-siding",
    },
    {
        title: "Smart Board",
        description: "Upgrade your exterior with our expert Smart Board installation. We deliver durable, high-performance siding solutions that enhance your home's appearance and protection.",
        image: ServiceIcon5,
        alt: "smart-board-image",
        href: "/smart-board",
    },
    {
        title: "Soffit & Fascia",
        description: "Protect and beautify your home with our expert Soffit and Fascia services. We ensure proper ventilation and lasting protection while enhancing your home's architectural details.",
        image: ServiceIcon6,
        alt: "soffit-fascia-image",
        href: "/soffit-fascia",
    },
    {
        title: "Eavestrough",
        description: "Keep your home protected with our professional eavestrough services. We provide expert installation and maintenance to ensure proper water management and protection.",
        image: ServiceIcon7,
        alt: "eavestrough-image",
        href: "/eavestrough",
    },
    {
        title: "Hardy Board",
        description: "Experience ultimate durability with our Hardy Board solutions. We provide expert installation of this premium fiber cement siding for lasting beauty and protection.",
        image: ServiceIcon8,
        alt: "hardy-image",
        href: "/hardy",
    },
]
