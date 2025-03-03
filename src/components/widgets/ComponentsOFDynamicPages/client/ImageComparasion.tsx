"use client";
import ReactCompareImage from "react-compare-image";
import { ChevronsUpDown } from "lucide-react";

interface ImageComparasionProps {
  vertical?: boolean;
}

const ImageComparasion = ({ vertical = false }: ImageComparasionProps) => {
  return (
    <div className="w-full max-w-[700px] h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">
    <ReactCompareImage
      leftImage="https://singhexterior.ca/wp-content/uploads/2024/08/DJI_0109-1024x768.jpg"
      rightImage="https://singhexterior.ca/wp-content/uploads/2024/08/DJI_0123-1024x768.jpg"
      hover={true}
      handle={
        <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center">
          <div className={`w-6 h-6 flex items-center justify-center ${vertical ? "" : "rotate-90"}`}>
            <ChevronsUpDown className={`${vertical ? "" : "rotate-180"} w-6 h-6`} />
          </div>
        </div>
      }
      handleSize={32}
      sliderPositionPercentage={0.5}
      vertical={vertical}
    />
  </div>
  )
}

export default ImageComparasion
