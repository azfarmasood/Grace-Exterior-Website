import { StaticImageData } from "next/image";


interface ImageData {
    id: number;
    image: string | StaticImageData;
    alt: string;
}

export interface ImageGallerys {
    imageSlug: string;
    images: ImageData[];
}