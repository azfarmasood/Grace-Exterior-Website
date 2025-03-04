import FeaturedTestimonial from "./client/WhatOurClientSayClient/FeatureTestmonialClient";
import TestimonialCard from "./client/WhatOurClientSayClient/TestimonialCaard";

interface Testimonial {
  title: string;
  content: string;
  delay: number;
}

const testimonials: Testimonial[] = [
  {
    title: "Exceptional Stucco Work",
    content: "Grace Exterior's craftsmanship is unmatched. Their attention to detail and expertise in stucco application has completely transformed our home's appearance. The team was professional and efficient throughout the entire process.",
    delay: 0.2
  },
  {
    title: "Outstanding Exterior Renovation",
    content: "We couldn't be happier with our exterior renovation. Grace Exterior's team brought our vision to life with their expertise and dedication. The quality of work and customer service exceeded our expectations.",
    delay: 0.4
  },
  {
    title: "Professional and Reliable",
    content: "From start to finish, Grace Exterior demonstrated exceptional professionalism. Their communication was clear, the work was completed on schedule, and the results are stunning. We highly recommend their services!",
    delay: 0.6
  }
];

const WhatOurClientsSaySection = () => {
  return (
    <section className="box-border font-medium min-h-screen py-24 relative w-full bg-black">
      <div className="max-w-[75rem] h-full relative mx-auto px-4">
        <div className="h-full relative w-full flex flex-col">
          <div className="content-start flex-wrap h-full relative w-full flex">
            <div
              className="items-start text-[#E31E24] font-bold h-8 justify-center mb-5 relative text-center uppercase w-full"
              style={{
                letterSpacing: "4px",
              }}
            >
              <div className="h-8 -mb-3.5 w-full">
                <p className="h-8 mb-4">our reviews</p>
              </div>
            </div>

            <div className="items-start justify-center mb-12 relative text-center w-full">
              <div className="max-w-[43.75rem] mx-auto px-4">
                <h2 className="text-white text-[2.5rem] md:text-[2.88rem] font-semibold leading-[1.2] md:leading-[4.25rem]">
                  What Our Clients Say About Grace Exterior
                </h2>
              </div>
            </div>

            <section className="w-full mb-12">
              <FeaturedTestimonial />
            </section>

            <section className="w-full">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard
                    key={index}
                    title={testimonial.title}
                    content={testimonial.content}
                    delay={testimonial.delay}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatOurClientsSaySection;
