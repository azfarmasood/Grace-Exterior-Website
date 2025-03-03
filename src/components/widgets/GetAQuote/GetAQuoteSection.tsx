import GetAQuoteForm from "@/components/widgets/GetAQuote/client/GetAQuoteForm";

const GetAQuoteSection = () => {
 

  return (
    <section className="w-full px-4 py-8 md:py-12 bg-zinc-100">
      <div className="max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto bg-white">
        <div className="w-full">
          <div className="flex flex-col w-full border border-sky-800 p-4 sm:p-6 md:p-8">
            <div className="text-sky-800 font-bold text-center uppercase mb-4 md:mb-6 tracking-wider md:tracking-widest">
              <p className="text-sm md:text-base">Quotation</p>
            </div>

            <div className="mb-3 md:mb-5 text-center">
              <h2 className="text-slate-950 text-2xl sm:text-3xl md:text-4xl font-semibold">
                Get a Free Estimation and Quotation
              </h2>
            </div>

            <div className="mb-5 md:mb-8 text-center">
              <p className="text-xs sm:text-sm px-0 sm:px-4">
                Unlock your project{"'"}s potential with our free estimation and
                quotation service. Accurate assessments, transparent pricing
                – empowering you to make informed decisions. Schedule yours
                today!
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
