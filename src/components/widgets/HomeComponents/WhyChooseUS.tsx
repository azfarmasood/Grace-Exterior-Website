import Image from "next/image";
import WhyChooseUsImage from "@/public/Images/HomeSectionImages/WhyChooseUsImage/Singh-Exterior.jpeg";

const WhyChooseUSSection = () => {
  return (
    <section className="w-full">
      <div className="flex bg-[#F3ECF2] min-h-screen flex-col-reverse lg:flex-row items-center justify-center w-full relative z-10">
        <div className="bg-[#031119] w-full lg:w-[40%] flex flex-col h-auto lg:h-[800px] items-center justify-center py-8 lg:py-0">
          {/* Content 1 */}
          <div className="flex sm:flex-row flex-col items-center sm:justify-start justify-center sm:text-start text-center gap-4 lg:gap-6 px-6 lg:px-10 w-full">
            <span className="box-border bg-[#0f618f] text-[rgb(105,_114,_125)] p-[15px] inline-block text-center [transition:0.3s] rounded-[50%] m-0 font-medium font-[Manrope,_sans-serif]">
              <svg
                aria-hidden="true"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:w-5 sm:h-5 w-7 h-7 text-white"
                fill="currentColor"
              >
                <path d="M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"></path>
              </svg>{" "}
            </span>
            <div className="max-w-sm">
              <h1 className="text-white sm:text-2xl text-lg sm:mt-10 mt-4 mb-4 font-bold">
                Best Quality Materials
              </h1>
              <p className="text-white sm:text-base text-sm">
                We use the finest products to ensure lasting durability and
                superior performance.
              </p>
            </div>
          </div>
          {/* Content 2 */}
          <div className="flex sm:flex-row flex-col items-center sm:justify-start justify-center sm:mt-0 mt-10 sm:text-start text-center gap-4 lg:gap-6 px-6 lg:px-10 w-full">
            <span className="box-border bg-[#0f618f] text-[rgb(255,_255,_255)] p-[15px] fill-[rgb(255,_255,_255)] inline-block text-[20px] leading-[20px] text-center [transition:0.3s] rounded-[50%] m-0 font-medium font-[Manrope,_sans-serif]">
              <svg
                aria-hidden="true"
                viewBox="0 0 288 512"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:w-5 sm:h-5 w-7 h-7 text-white"
                fill="currentColor"
              >
                <path d="M209.2 233.4l-108-31.6C88.7 198.2 80 186.5 80 173.5c0-16.3 13.2-29.5 29.5-29.5h66.3c12.2 0 24.2 3.7 34.2 10.5 6.1 4.1 14.3 3.1 19.5-2l34.8-34c7.1-6.9 6.1-18.4-1.8-24.5C238 74.8 207.4 64.1 176 64V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48h-2.5C45.8 64-5.4 118.7.5 183.6c4.2 46.1 39.4 83.6 83.8 96.6l102.5 30c12.5 3.7 21.2 15.3 21.2 28.3 0 16.3-13.2 29.5-29.5 29.5h-66.3C100 368 88 364.3 78 357.5c-6.1-4.1-14.3-3.1-19.5 2l-34.8 34c-7.1 6.9-6.1 18.4 1.8 24.5 24.5 19.2 55.1 29.9 86.5 30v48c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16v-48.2c46.6-.9 90.3-28.6 105.7-72.7 21.5-61.6-14.6-124.8-72.5-141.7z"></path>
              </svg>{" "}
            </span>
            <div className="max-w-sm">
              <h1 className="text-white sm:text-2xl text-lg sm:mt-10 mt-4 mb-4 font-bold">
                Affordable Price
              </h1>
              <p className="text-white sm:text-base text-sm">
                Offering budget-friendly solutions without compromising on
                quality and excellence.
              </p>
            </div>
          </div>
          {/* Content 3 */}
          <div className="flex sm:flex-row flex-col sm:mt-0 mt-10 items-center sm:justify-start justify-center sm:text-start text-center gap-4 lg:gap-6 px-6 lg:px-10 w-full">
            <span className="box-border bg-[#0f618f] text-[rgb(105,_114,_125)] p-[15px] fill-[rgb(255,_255,_255)] inline-block text-[20px] leading-[20px] text-center [transition:0.3s] rounded-[50%] m-0 font-medium font-[Manrope,_sans-serif]">
              <svg
                aria-hidden="true"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:w-5 sm:h-5 w-7 h-7 text-white"
                fill="currentColor"
              >
                <path d="M223.75 130.75L154.62 15.54A31.997 31.997 0 0 0 127.18 0H16.03C3.08 0-4.5 14.57 2.92 25.18l111.27 158.96c29.72-27.77 67.52-46.83 109.56-53.39zM495.97 0H384.82c-11.24 0-21.66 5.9-27.44 15.54l-69.13 115.21c42.04 6.56 79.84 25.62 109.56 53.38L509.08 25.18C516.5 14.57 508.92 0 495.97 0zM256 160c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm92.52 157.26l-37.93 36.96 8.97 52.22c1.6 9.36-8.26 16.51-16.65 12.09L256 393.88l-46.9 24.65c-8.4 4.45-18.25-2.74-16.65-12.09l8.97-52.22-37.93-36.96c-6.82-6.64-3.05-18.23 6.35-19.59l52.43-7.64 23.43-47.52c2.11-4.28 6.19-6.39 10.28-6.39 4.11 0 8.22 2.14 10.33 6.39l23.43 47.52 52.43 7.64c9.4 1.36 13.17 12.95 6.35 19.59z"></path>
              </svg>{" "}
            </span>
            <div className="max-w-sm">
              <h1 className="text-white sm:text-2xl text-lg sm:mt-10 mt-4 mb-4 font-bold">
                Accredited Company
              </h1>
              <p className="text-white sm:text-base text-sm">
                We{"'"}re a certified company, ensuring reliability,
                professionalism, and industry expertise.
              </p>
            </div>
          </div>
          {/* Content 4 */}
          <div className="flex sm:flex-row   flex-col sm:mt-0 mt-10 items-center sm:justify-start justify-center sm:text-start text-center gap-4 lg:gap-6 px-6 lg:px-10 w-full">
            <span className="box-borde bg-[#0f618f]  text-[rgb(105,_114,_125)] p-[15px] fill-[rgb(255,_255,_255)] inline-block text-[20px] leading-[20px] text-center [transition:0.3s] rounded-[50%] m-0 font-medium font-[Manrope,_sans-serif]">
              <svg
                aria-hidden="true"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:w-5 sm:h-5 w-7 h-7 text-white"
                fill="currentColor"
              >
                <path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"></path>
              </svg>{" "}
            </span>
            <div className="max-w-sm">
              <h1 className="text-white sm:text-2xl text-lg sm:mt-10 mt-4 mb-4 font-bold">
                Quality Maintenance
              </h1>
              <p className="text-white sm:text-base text-sm">
                Ensuring enduring quality through meticulous upkeep and expert
                care.
              </p>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[50%] relative z-10 sm:mt-8 lg:mt-20 px-4 lg:px-12">
          <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
            <h2 className="text-base font-bold uppercase mb-4 tracking-[3px]">
              Why Choose Us
            </h2>
            <h1 className="text-3xl lg:text-5xl font-medium mb-4 leading-normal">
              Best Contracting & Exterior Services Guaranteed
            </h1>
            <p className="lg:text-[16.4px] text-sm lg:px-0 px-4 font-medium leading-7 mb-8 lg:mb-4">
              Singh Contracting & Exterior, we believe in providing reliable,
              efficient, and cost-effective solutions for all your contracting &
              exterior needs. Trust us to transform your property into a
              beautiful, secure, and comfortable space.
            </p>
          </div>
          <Image
            src={WhyChooseUsImage}
            alt="Singh Contracting Exterior"
            className="relative lg:-ml-40 z-10 w-full h-auto object-cover mb-10"
            width={1600}
            height={1200}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUSSection;
