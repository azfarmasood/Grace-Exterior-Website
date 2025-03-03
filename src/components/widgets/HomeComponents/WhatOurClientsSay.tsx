import { Quote } from "lucide-react";
import WhatOurClientsSayImage from "@/public/Images/HomeSectionImages/WhatOurClientSay/WhatOurClientSay.jpeg";
const WhatOurClientsSaySection = () => {
  return (
    <div>
      <section className="box-border font-medium min-h-screen py-24 relative w-full bg-slate-950">
        <div className="max-w-[75rem] h-full relative mx-auto px-4">
          <div className="h-full relative w-full flex flex-col">
            <div className="content-start flex-wrap h-full relative w-full flex">
              <div
                className="items-start text-slate-950 font-bold h-8 justify-center mb-5 relative text-center uppercase w-full"
                style={{
                  letterSpacing: "4px",
                }}
              >
                <div className="h-8 -mb-3.5 w-full">
                  <p className="h-8 mb-4">Testimonials</p>
                </div>
              </div>

              <div className="items-start justify-center mb-5 relative text-center w-full">
                <div className="max-w-[43.75rem] mx-auto px-4">
                  <h2 className="text-white text-[2.5rem] md:text-[2.88rem] font-semibold leading-[1.2] md:leading-[4.25rem]">
                    What Our Clients Say About Singh Contracting & Exterior
                  </h2>
                </div>
              </div>

              <section className="w-full">
                <div className="relative w-full flex flex-col md:flex-row">
                  <div className="w-full md:w-1/2 min-h-[24rem]">
                    <div style={{
                      backgroundImage: `url(${WhatOurClientsSayImage.src})`,
                    }} className={`bg-cover bg-center h-full min-h-[24rem]`}></div>
                  </div>

                  <div className="w-full md:w-1/2">
                    <div className="content-center items-center flex-wrap min-h-[24rem] relative w-full flex bg-slate-900/50 backdrop-blur-sm border border-gray-200/20 p-6 md:p-12">
                      <div className="text-white text-[2.88rem] mb-6">
                        <Quote className="w-14 h-14 text-white" />
                      </div>

                      <div className="text-white text-[1.38rem] font-semibold mb-6">
                        <p>
                          “Singh Contracting & Exterior exceeded our
                          expectations in every way.“
                        </p>
                      </div>

                      <div className="text-stone-300 text-[1.38rem]">
                        <p>
                          From the initial consultation to the final inspection,
                          their team was professional, punctual, and incredibly
                          knowledgeable. Our new roof is not only durable but
                          also enhances the curb appeal of our home. We couldn
                          {"'"}t be happier with the results
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="w-full">
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                  <div className="bg-slate-900/50 backdrop-blur-sm border-b border-l border-gray-200/20 p-6 md:p-12">
                    <div className="text-white text-[2.88rem] mb-6">
                      <Quote className="w-14 h-14 text-white" />
                    </div>
                    <div className="text-white text-[1.38rem] font-semibold mb-6">
                      <p>“Exceptional Roofing Service”</p>
                    </div>
                    <div className="text-stone-300 text-[1.38rem]">
                      <p>
                        Singh Contracting & Exterior exceeded our expectations
                        in every way. Our new roof is not only durable but also
                        enhances the curb appeal of our home. We couldn{"'"}t be
                        happier with the results!
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 backdrop-blur-sm border-b border-l md:border-r border-gray-200/20 p-6 md:p-12">
                    <div className="text-white text-[2.88rem] mb-6">
                      <Quote className="w-14 h-14 text-white" />
                    </div>
                    <div className="text-white text-[1.38rem] font-semibold mb-6">
                      <p>“Beautiful Roof Transformation”</p>
                    </div>
                    <div className="text-stone-300 text-[1.38rem]">
                      <p>
                        The team at Singh Contracting & Exterior transformed our
                        old roof into a beautiful, modern feature. They were
                        efficient, respectful, and left our property spotless.
                        We{"'"}ve received so many compliments!
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 backdrop-blur-sm border-b border-l lg:border-l-0 lg:border-r border-gray-200/20 p-6 md:p-12">
                    <div className="text-white text-[2.88rem] mb-6">
                      <Quote className="w-14 h-14 text-white" />
                    </div>
                    <div className="text-white text-[1.38rem] font-semibold mb-6">
                      <p>“Quick & Reliable Storm Repairs”</p>
                    </div>
                    <div className="text-stone-300 text-[1.38rem]">
                      <p>
                        Singh Contracting & Exterior delivered exceptional
                        service after a storm damaged our roof. The repair work
                        was done with precision, and we felt confident in their
                        expertise. Extremely satisfied with the outcome!
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatOurClientsSaySection;
