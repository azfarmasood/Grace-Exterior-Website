import GetAQuoteForm from "@/components/widgets/GetAQuote/client/GetAQuoteForm";

const GetAQuoteSection = () => {
  return (
    <section className="w-full px-4 py-8 md:py-12 bg-zinc-100">
      <div className="max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto bg-white">
        <div className="w-full">
          <div className="flex flex-col w-full border border-black p-4 sm:p-6 md:p-8">
            <div className="text-[#E31E24] font-bold text-center uppercase mb-4 md:mb-6 tracking-wider md:tracking-widest">
              <p className="text-sm md:text-base">Free Estimate</p>
            </div>

            <div className="mb-3 md:mb-5 text-center">
              <h2 className="text-slate-950 text-2xl sm:text-3xl md:text-4xl font-semibold">
                Request Your Free Quote Today
              </h2>
            </div>

            <div className="mb-5 md:mb-8 text-center">
              <p className="text-xs sm:text-sm px-0 sm:px-4">
                Transform your property with Grace Exterior{"'"}s professional services. Get a detailed, no-obligation quote for your exterior renovation project. Our experts are ready to bring your vision to life with quality craftsmanship and attention to detail.
              </p>
            </div>
            <GetAQuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetAQuoteSection;
