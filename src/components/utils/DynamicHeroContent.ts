import { DynamicHeroProps } from "@/components/types/DynamicHero";
import Image12 from "../../../public/Images/DynamicGalleryProductImages/image (12).jpeg";
import Image13 from "../../../public/Images/DynamicGalleryProductImages/image (13).jpeg";
import Image14 from "../../../public/Images/DynamicGalleryProductImages/image (14).jpeg";

export const DynamicHeroContent: DynamicHeroProps[] = [
  {
    slug: "roofing",
    content1: {
      title: "Exceptional Roofing Solutions",
      description:
        "At Singh Contracting & Exterior, we provide top-tier roofing services that merge our expertise, quality craftsmanship, and reliability. Your roof does more than shield your home; it ensures your safety and comfort. Understanding this, we offer a variety of roofing services customized to meet your specific requirements.",
      image1: Image12.src,
      image2: Image13.src,
      image3: Image14.src,
      alt: "Singh Contracting & Exterior",
    },
    content2: {
      title: "Comprehensive Roofing Expertise",
      description:
        "Singh Contracting & Exterior goes beyond simple roof repairs; we deliver peace of mind. Our skilled team offers specialized roofing services designed to protect your home while enhancing its aesthetic appeal.",
      bulletpoints: [
        "Thorough Roof Assessments",
        "Professional Roof Repairs",
        "Complete Roof Replacements",
        "Roof Maintenance Services",
      ],
    },
    content3: {
      title: "Why Partner with Singh Contracting & Exterior for Roofing?",
      description:
        "Choosing Singh Contracting & Exterior is choosing a partner you can trust with your home’s protection and visual appeal. Contact us today for a consultation and discover roofing services that exceed your expectations.",
      bulletpoints: [
        {
          span: "Masterful Craftsmanship",
          bulletpoints:
            "Choosing Singh Contracting & Exterior is choosing a partner you can trust with your home’s protection and visual appeal. Contact us today for a consultation and discover roofing services that exceed your expectations.",
        },
        {
          span: "Exceptional Customer Service",
          bulletpoints:
            "Our commitment to customer satisfaction is at the heart of everything we do. We listen to your needs and provide solutions that exceed your expectations.",
        },
        {
          span: "Guaranteed Quality",
          bulletpoints:
            "We stand behind our work with a commitment to quality and durability. Your satisfaction is our top priority.",
        },
        {
          span: "Timely Project Completion",
          bulletpoints:
            "We understand the importance of timely completion. Our team works efficiently to get your roofing project done right the first time.",
        },
        {
          span: "Expert Advice and Recommendations",
          bulletpoints:
            "Our team of experts is here to provide you with expert advice and recommendations. We listen to your needs and provide solutions that exceed your expectations.",
        },
      ],
    },
    isImageComparasionAvailable: true,
  },
  {
    slug: "exterior",
    content1: {
      title: "Premier Exterior Enhancements",
      description:
        "At Singh Contracting & Exterior, we focus on elevating the beauty and strength of your home’s exterior. Our skilled team provides a range of services designed to transform your property into a visually appealing and durable space.",
      image1: Image12.src,
      image2: Image13.src,
      image3: Image14.src,
      alt: "Singh Contracting & Exterior",
    },
    content2: {
      title: "Elevate Your Home’s Exterior",
      description:
        "Discover our specialized exterior services where durability meets stunning design. At Singh Contracting & Exterior, we are committed to enhancing the outer appearance of your home while ensuring it stands strong against the elements.",
        bulletpoints: [
          "Custom Siding Installations",
          "Expert Stucco Finishes",
          "Hardy Vinyl Siding",
          "Professional Exterior Painting",
        ],
    },
    content3: {
      title: "Why Choose Singh Contracting & Exterior for Your Exterior Needs?",
      description: "Choosing Singh Contracting & Exterior means investing in quality and dependability. Let us transform your home’s exterior into a work of art. Contact us today for a consultation, and experience the exceptional service and craftsmanship that sets us apart.",
      bulletpoints: [
        {
          span: "Expert Craftsmanship:",
          bulletpoints: "Our seasoned craftsmen deliver exceptional work with a focus on precision and detail, ensuring a flawless finish in every project.",
        },
        {
          span: "Top-Quality Materials:",
          bulletpoints: "We prioritize using the best materials that ensure long-lasting protection and beauty for your home’s exterior.",
        },
        {
          span: "Transparent Communication:",
          bulletpoints: "We believe in keeping you informed every step of the way, ensuring your confidence in the progress and outcome of your project.",
        },
        {
          span: "On-Time Delivery:",
          bulletpoints: "We respect your time and work diligently to complete projects on schedule without compromising on quality, reducing any disruption to your life.",
        },
      ]
    },
    isImageComparasionAvailable: false,
  },
];
