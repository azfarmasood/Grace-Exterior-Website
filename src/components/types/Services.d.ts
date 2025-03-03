import { StaticImageData } from "next/image";

export interface ServiceItemsProps {
    title: string;
    description: string;
    image: string | StaticImageData;
    alt: string;
    href: string;
}