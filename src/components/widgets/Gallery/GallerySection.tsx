import ImageGallery from "@/components/widgets/ComponentsOFDynamicPages/client/ImageGallery";
import HeroImage from "@/public/Images/GalleryImages/Image.jpeg";
import { images } from "@/components/utils/GalleryImages";
import Image from "next/image";

const GallerySection = () => {
  const galleryImageData = images.find((items) => items.imageSlug === "gallery")!;
  return (
    <section className="relative">
      <div className="relative">
        <div className="h-[400px] relative mb-10">
          <Image
            src={HeroImage}
            alt="Gallery"
            className="w-full h-full object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-[#031119] opacity-80"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-4xl md:text-6xl font-bold">Gallery</h1>
          </div>
        </div>
        
        {/* Videos Section */}
        <div className="items-center box-border flex-col font-medium justify-center leading-[1.88rem] relative w-full max-w-[71.25rem] flex gap-5 p-3 mx-auto">
          <div className="items-center flex-col h-16 justify-center w-full max-w-[70rem] gap-5">
            <div className="w-full">
              <h2 className="text-slate-950 text-[2rem] md:text-[2.88rem] font-semibold leading-[4.25rem]">
                Videos
              </h2>
            </div>
          </div>

          {/* Video Container */}
          <div className="content-start items-center flex-col justify-start w-full gap-5 p-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
              <div className="h-72 w-full">
                <video
                  className="h-full w-full object-cover"
                  controls
                >
                  <source src="/videos/video1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="h-72 w-full">
                <video
                  className="h-full w-full object-cover"
                  controls
                >
                  <source src="/videos/video2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="items-center box-border flex-col font-medium justify-center leading-[1.88rem] relative w-full max-w-[71.25rem] flex gap-5 p-3 mx-auto">
          <div className="items-center flex-col h-16 justify-center w-full max-w-[70rem] gap-5">
            <div className="w-full">
              <h2 className="text-slate-950 text-[2rem] md:text-[2.88rem] font-semibold leading-[4.25rem]">
                Gallery
              </h2>
            </div>
          </div>

          {/* Gallery Section - Underline */}
          <div className="items-center flex-col justify-center w-full max-w-[71.25rem] gap-5">
            <div className="h-full -mt-5 w-full">
              <div className="h-1 w-full flex">
                <span className="border-t-[#E31E24] border-t-4 h-1 mr-auto w-20 md:w-40 flex border-solid"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {galleryImageData.imageSlug === "gallery" && (
      <div className="items-center box-border flex-col font-medium justify-center leading-[1.88rem] relative w-full max-w-[71.25rem] flex gap-5 p-3 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full px-4">
          {galleryImageData.images.map((items) => (
            <div key={items.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <ImageGallery 
                image={items.image} 
                alt={items.alt} 
                pages="gallery"
              />
            </div>
          ))}
        </div>
      </div>
      )}
    </section>
  );
};

export default GallerySection;
