import Image from "next/image";
import OurPartnersImag1 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage1.png";
import OurPartnersImag2 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage2.jpg";
import OurPartnersImag3 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage3.jpg";

const OurPartnersSection = () => {
  return (
    <div>
      <div>
        <section
          className="box-border font-medium py-12 md:py-24 relative w-full bg-white"
          id="section-1"
        >
          <div className="max-w-[75rem] px-4 relative flex m-auto" id="div-1">
            <div className="relative w-full flex" id="div-2">
              <div className="content-start flex-wrap relative w-full flex">
                <div className="items-start justify-center mb-8 md:mb-5 relative text-center w-full">
                  <div className="mx-4 md:mx-auto max-w-[43.75rem]" id="div-3">
                    <h2 className="text-slate-950 text-3xl md:text-[2.88rem] font-semibold leading-tight md:leading-[4.25rem]">
                      Our Partners
                    </h2>
                  </div>
                </div>

                <section className="relative w-full border-2 border-zinc-900/[0.15] border-solid">
                  <div
                    className="max-w-[81.25rem] relative w-full m-auto"
                    id="div-4"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-3 w-full">
                      {/* First Partner */}
                      <div className="p-8 md:p-16 border-r border-b md:border-b-0 border-zinc-900/[0.15] border-solid">
                        <div className="flex items-center justify-center h-full">
                          <Image
                            className="max-w-full opacity-50 w-[60%] transition-all duration-300 hover:opacity-100 hover:scale-105"
                            id="Image-1"
                            alt="Image 1"
                            src={OurPartnersImag1}
                            width={500}
                            height={500}
                          />
                        </div>
                      </div>

                      {/* Second Partner */}
                      <div className="p-8 md:p-16 border-b md:border-b-0 md:border-r border-zinc-900/[0.15] border-solid">
                        <div className="flex items-center justify-center h-full">
                          <Image
                            className="max-w-full opacity-50 w-[60%] transition-all duration-300 hover:opacity-100 hover:scale-105"
                            id="Image-2"
                            alt="Image 2"
                            src={OurPartnersImag2}
                            width={500}
                            height={500}
                          />
                        </div>
                      </div>

                      {/* Third Partner */}
                      <div className="col-span-2 md:col-span-1 p-8 md:p-16">
                        <div className="flex items-center justify-center h-full">
                          <Image
                            className="max-w-full opacity-50 w-[40%] md:w-[60%] transition-all duration-300 hover:opacity-100 hover:scale-105"
                            id="Image-3"
                            alt="Image 3"
                            src={OurPartnersImag3}
                            width={500}
                            height={500}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OurPartnersSection;
