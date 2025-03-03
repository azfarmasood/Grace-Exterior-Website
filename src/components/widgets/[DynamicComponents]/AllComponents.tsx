import { PagesSlug, notFoundSettings } from "@/components/utils/PageSlug";
import Hero from "@/components/widgets/ComponentsOFDynamicPages/Hero";
import { notFound } from "next/navigation";
import ImageSection from "@/components/widgets/ComponentsOFDynamicPages/ImageSection";

const AllComponents = ({ pages }: { pages: string }) => {
  const page = PagesSlug.filter((page) => page.slug === pages);
  const isPageAvailable = notFoundSettings.filter(
    (page) => page.dontShowNotFound === true
  );
  return page.length === 0 && isPageAvailable.length > 0 ? (
    notFound()
  ) : (
    <main>
      <Hero pages={pages} />
      <ImageSection pages={pages} />
    </main>
  );
};

export default AllComponents;
