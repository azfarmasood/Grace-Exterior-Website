"use client";
import Image, { StaticImageData } from "next/image";
import { Share2, X, ZoomIn, ZoomOut } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/counter.css";
import { useState } from "react";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import "yet-another-react-lightbox/styles.css";
import Share from "yet-another-react-lightbox/plugins/share";
import Download from "yet-another-react-lightbox/plugins/download";
import { images } from "@/components/utils/GalleryImages";

const ImageGallery = ({
  pages,
  image,
  alt,
}: {
  pages: string;
  image: string | StaticImageData;
  alt: string;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [photoIndex, setPhotoIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const pageSlugImageData = images.find((items) => items.imageSlug === pages)!;

  const slides = pageSlugImageData
    ? pageSlugImageData.images.map((img) => ({
        src: img.image.toString(),
        download: true,
        downloadFilename: `singh-exterior-${img.id}.jpg`,
        downloadUrl: img.image.toString(),
      }))
    : [
        {
          src: image.toString(),
          download: true,
          downloadFilename: "singh-exterior.jpg",
          downloadUrl: image.toString(),
        },
      ];

  return (
    <section>
      <div
        className="cursor-pointer"
        onClick={() => {
          const currentImageIndex = pageSlugImageData?.images.findIndex(
            (img) => img.image.toString() === image.toString()
          ) ?? 0;
          setPhotoIndex(currentImageIndex);
          setOpen(true);
        }}
      >
        <Image
          src={image}
          alt={alt}
          width={600}
          height={600}
          className="hover:opacity-80 transition-opacity"
          priority
        />
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={photoIndex}
        plugins={[Zoom, Counter, Fullscreen, Share, Download]}
        carousel={{ finite: true }}
        animation={{ fade: 300 }}
        zoom={{
          maxZoomPixelRatio: 3,
          doubleClickMaxStops: 1,
          scrollToZoom: true,
          pinchZoomDistanceFactor: 100,
          zoomInMultiplier: 4,
          doubleClickDelay: 0,
        }}
        on={{
          zoom: ({ zoom }) => setIsZoomed(zoom > 1),
          view: ({ index }) => setPhotoIndex(index),
        }}
        render={{
          buttonZoom: ({ zoomIn, zoomOut }) => (
            <button
              key={"zoom-button"}
              type="button"
              className="yarl__button"
              onClick={isZoomed ? zoomOut : zoomIn}
            >
              {isZoomed ? (
                <ZoomOut className="w-6 h-6" />
              ) : (
                <ZoomIn className="w-6 h-6" />
              )}
            </button>
          ),
          buttonClose: () => (
            <button
              key="close-button"
              type="button"
              className="yarl__button"
              onClick={() => setOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          ),
          buttonShare: function RenderShare() {
            return (
              <button
                key="share-button"
                type="button"
                className="yarl__button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Singh Exterior",
                      url: slides[photoIndex].src,
                    });
                  }
                }}
              >
                <Share2 className="w-6 h-6" />
              </button>
            );
          },
        }}
        share={{
          share: async ({ slide }) => {
            if (navigator.share) {
              await navigator.share({
                title: "Singh Exterior",
                url: slide.src,
              });
            }
          },
        }}
        download={{
          download: ({ slide, saveAs }) => {
            // Custom download function
            saveAs(slide.src, "desired-filename.jpg");
          },
        }}
        styles={{
          container: {
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(1px)",
          },
        }}
      />
    </section>
  );
};

export default ImageGallery;
