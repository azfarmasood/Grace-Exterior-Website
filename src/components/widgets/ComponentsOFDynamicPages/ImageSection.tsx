import ImageGallery from "@/components/widgets/ComponentsOFDynamicPages/client/ImageGallery";
import { images } from "@/components/utils/GalleryImages";

const ImageSection = ({ pages }: { pages: string }) => {
  const pageSlugImageData = images.find((items) => items.imageSlug === pages);

  if (
    !pageSlugImageData ||
    !pageSlugImageData.images ||
    pageSlugImageData.images.length === 0
  ) {
    return;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-10">
      {pageSlugImageData.images.map((item) => (
        <ImageGallery
          key={item.id}
          pages={pages}
          image={item.image}
          alt={item.alt}
        />
      ))}
    </div>
  );
};

export default ImageSection;
