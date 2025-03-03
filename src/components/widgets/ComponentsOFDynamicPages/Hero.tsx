import { DynamicHeroContent } from "@/components/utils/DynamicHeroContent";
import HeroDynamicComponent from "./server/HeroDynamicComponent";

const Hero = ({ pages }: { pages: string }) => {
  const data = DynamicHeroContent.find((content) => content.slug === pages)!;
  if (!data) {
    return;
  }
  return (
    <section>
      <HeroDynamicComponent
        key={data.slug} 
        content1={data.content1}
        content2={data.content2}
        content3={data.content3}
        isImageComparasionAvailable={data.isImageComparasionAvailable}
        slug={data.slug}
        pages={pages}
      />
    </section>
  );
};

export default Hero;
