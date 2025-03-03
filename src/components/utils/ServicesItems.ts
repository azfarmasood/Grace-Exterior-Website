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
        title: "Roofing",
        description: " From inspections and repairs to replacements and installations,\nwe ensure durable roofs that safeguard\nyour home with unmatched quality.",
        image: ServiceIcon1,
        alt: "roofing-image",
        href: "/roofing",
    },
    {
        title: "Exterior",
        description: "At Singh Contracting & Exterior, we\nenhance your property's curb appeal\nwith top-quality exterior services. From siding to trim..",
        image: ServiceIcon2,
        alt: "exterior-image",
        href: "/exterior",
    },
    {
        title: "Stucco",
        description: "Elevate your home's facade with our expert stucco application, combining artistic finesse with weather-resistant durability for a stunning exterior finish.",
        image: ServiceIcon3,
        alt: "stucco-image",
        href: "/stucco",
    },
    {
        title: "Vinyl Siding",
        description: "At Singh Contracting & Exterior, we provide premium Vinyl Siding solutions, boosting curb appeal with durable, low-maintenance, and stylish options.",
        image: ServiceIcon4,
        alt: "vinyl-siding-image",
        href: "/vinyl-siding",
    },
    {
        title: "Smart Board",
        description: "At Singh Contracting & Exterior, we provide expert Smart Board services, delivering durable, high-performance siding with innovative quality.",
        image: ServiceIcon5,
        alt: "smart-board-image",
        href: "/smart-board",
    },
    {
        title: "Soffit Fascia",
        description: "At Singh Contracting & Exterior, we offer expert Soffit and Fascia services, adding durable, stylish protection to your home's exterior.",
        image: ServiceIcon6,
        alt: "soffit-fascia-image",
        href: "/soffit-fascia",
    },
    {
        title: "Eavestrough",
        description: "At Singh Contracting & Exterior, we provide expert eavestrough services, from installation to repair, ensuring durable rainwater protection.",
        image: ServiceIcon7,
        alt: "eavestrough-image",
        href: "/eavestrough",
    },
    {
        title: "Hardy",
        description: "At Singh Contracting & Exterior, our Hardy service offers expert installation, repair, and maintenance for a durable, weather-resistant exterior.",
        image: ServiceIcon8,
        alt: "hardy-image",
        href: "/hardy",
    },
]
