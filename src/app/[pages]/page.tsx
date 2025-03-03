import AllComponents from "@/components/widgets/[DynamicComponents]/AllComponents";
import { AwaitParams } from "@/components/utils/DynamicPages";
import { PagesSlug } from "@/components/utils/PageSlug";
import { Params } from "@/components/types/TypeParams";

export async function generateStaticParams() {
  return PagesSlug.map((pages) => ({
    pages: pages.slug, // Return the slug directly, matching the [pages] dynamic segment
  }));
}

// Update the Pages component to handle the asynchronous params
const DynamicPages = async ({ params }: { params: Params }) => {
  const { pages } = await params;
  const pageParams = await AwaitParams({ pages });

  return (
    <main>
      <AllComponents pages={pageParams} />
    </main>
  );
};

export default DynamicPages;
