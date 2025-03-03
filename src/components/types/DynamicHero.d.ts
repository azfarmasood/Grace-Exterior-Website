import { StaticImageData } from "next/image";

interface Content1Props {
    title: string;
    description: string;
    image1: string | StaticImageData;
    image2: string | StaticImageData;
    image3: string | StaticImageData;
    alt: string;
}

interface Content2Props {
    title: string;
    description: string;
    bulletpoints: string[];
}

interface Content3BulletpointsProps {
    span: string;
    bulletpoints: string;
}

interface Content3Props {
    title: string;
    description?: string;
    bulletpoints: Content3BulletpointsProps[];
    descriptionTop?: string;
    isDescriptionTopAvailable?: boolean;
}

export interface DynamicHeroProps {
    slug: string;
    content1: Content1Props;
    content2: Content2Props;
    content3: Content3Props;
    isImageComparasionAvailable: boolean;
}

export type FullContentProps = DynamicHeroProps & {
    pages: string;
};