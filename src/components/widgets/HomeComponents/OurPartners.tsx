import PartnerCard from "./client/OurPartnersClient/PartnerCardClient";
import OurPartnersImag1 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage1.png";
import OurPartnersImag2 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage2.jpg";
import OurPartnersImag3 from "@/public/Images/HomeSectionImages/OurPartnerImage/OurPartnerImage3.jpg";

const partners = [
  {
    image: OurPartnersImag1,
    delay: 0.2,
    className: "border-r border-b md:border-b-0 border-[#E31E24]/40"
  },
  {
    image: OurPartnersImag2,
    delay: 0.4,
    className: "border-b md:border-b-0 md:border-r border-[#E31E24]/40"
  },
  {
    image: OurPartnersImag3,
    delay: 0.6,
    className: "col-span-2 md:col-span-1"
  }
];

const OurPartnersSection = () => {
  return (
    <section className="box-border font-medium py-12 md:py-24 relative w-full bg-black">
      <div className="max-w-[75rem] px-4 relative flex m-auto">
        <div className="relative w-full flex">
          <div className="content-start flex-wrap relative w-full flex">
            <div className="items-start text-[#E31E24] font-bold h-8 justify-center mb-5 relative text-center uppercase w-full"
              style={{
                letterSpacing: "4px",
              }}>
              <div className="h-8 -mb-3.5 w-full">
                <p className="h-8 mb-4">Trusted Partners</p>
              </div>
            </div>

            <div className="items-start justify-center mb-12 relative text-center w-full">
              <div className="mx-4 md:mx-auto max-w-[43.75rem]">
                <h2 className="text-white text-3xl md:text-[2.88rem] font-semibold leading-tight md:leading-[4.25rem]">
                  Grace Exterior{"'"}s Strategic Partnerships
                </h2>
                <p className="text-white/80 mt-4 text-lg">
                  Working with industry leaders to deliver excellence in exterior solutions
                </p>
              </div>
            </div>

            <section className="relative w-full border-2 border-[#E31E24]/40">
              <div className="max-w-[81.25rem] relative w-full m-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 w-full">
                  {partners.map((partner, index) => (
                    <PartnerCard
                      key={index}
                      imageSrc={partner.image}
                      delay={partner.delay}
                      className={partner.className}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartnersSection;
