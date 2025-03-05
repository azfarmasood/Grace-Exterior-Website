import ImageComparasion from "@/components/widgets/ComponentsOFDynamicPages/client/ImageComparasion";
import { DynamicHeroContent } from "@/components/utils/DynamicHeroContent";
import { FullContentProps } from "@/components/types/DynamicHero";
import { GoDotFill } from "react-icons/go";
import Image from "next/image";
import Image6 from "../../../../../public/Images/ProductsImages/Roofing/ImageCompare1.jpeg"
import Image9 from "../../../../../public/Images/ProductsImages/Roofing/ImageCompare2.jpeg"

const HeroDynamicComponent = ({
  pages,
  content1,
  content2,
  content3,
  isImageComparasionAvailable,
}: FullContentProps) => {
  const data = DynamicHeroContent.find((content) => content.slug === pages)!;
  return (
    data && (
      <div className="flex flex-col mx-auto px-4 md:px-8 lg:px-16 xl:px-32 container pt-8 md:pt-16 pb-16 md:pb-32">
        <div className="max-w-[1190px]">
          <div className="mb-4">
            <h2 className="box-border text-slate-950 mb-5 text-[2rem] md:text-[2.88rem] font-semibold leading-tight md:leading-[4.25rem] w-full">
              {content1.title}
            </h2>
            <p className="leading-relaxed">{content1.description}</p>
          </div>

          <div className="mb-4 flex flex-col md:flex-row gap-4 md:gap-10">
            <Image
              alt="Image"
              className="w-full md:w-96 h-auto max-w-full"
              src={content1.image1}
              width={384}
              height={288}
            />

            <Image
              className="w-full md:w-96 h-auto max-w-full"
              src={content1.image2}
              alt="Image"
              width={384}
              height={288}
            />
            <Image
              className="w-full md:w-96 h-auto max-w-full bg-zinc-100"
              src={content1.image3}
              alt="Image"
              width={384}
              height={288}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-10">
            <div className="flex-1">
              <h3 className="box-border mb-3 md:mb-5 leading-[32px] md:leading-[40px] text-[22px] md:text-[25px] font-semibold">
                {content2.title}
              </h3>
              <p className="font-medium">{content2.description}</p>
            </div>
            <div className="flex-1 mt-4 md:mt-10">
              <ul>
                {content2.bulletpoints.map((bulletpoint, index) => (
                  <li
                    key={index}
                    className="flex items-baseline gap-2 text-base font-medium pt-3"
                  >
                    <GoDotFill className="text-base min-w-[1rem] mt-1" />
                    {bulletpoint}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8">
            <h3 className="box-border text-slate-950 text-[1.63rem] leading-8 font-semibold mb-4">
              {content3.title}
            </h3>
            {content3.isDescriptionTopAvailable && (
              <p className="box-border font-medium h-20 leading-[1.88rem] pt-4 mb-4">
                {content3.descriptionTop}
              </p>
            )}
            <ul className="space-y-2">
              {content3.bulletpoints.map((items, index) => (
                <li key={index} className="flex items-baseline gap-4">
                  <GoDotFill className="text-base min-w-[1rem] translate-y-[2px]" />
                  <div>
                    <span className="font-bold">
                      {items.span}:{" "}
                    </span>
                    {items.bulletpoints}
                  </div>
                </li>
              ))}
            </ul>
            <p className="box-border font-medium h-20 leading-[1.88rem] pt-4">
              {content3.description}
            </p>
          </div>
          {isImageComparasionAvailable && (
            <div className="mt-8 flex justify-center">
              <ImageComparasion vertical={true} Image1={Image6.src} Image2={Image9.src} />
            </div>
          )}
        </div>
      </div>
    )
  );
};

export default HeroDynamicComponent;
