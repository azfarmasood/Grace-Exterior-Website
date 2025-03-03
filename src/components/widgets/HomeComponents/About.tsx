import AboutContent from './client/AboutAnimation';

const AboutSection = () => {
  return (
    <section className="box-border mx-auto relative bg-white px-4 sm:px-6 md:px-8 lg:px-40 py-8 md:py-[50px] text-black text-[14px] md:text-[16px] m-0 leading-[1.6] md:leading-[28.8px] font-medium font-[Manrope,_sans-serif]">
      <div className="box-border flex relative max-w-[1200px]">
        <div className="box-border flex min-h-[1px] relative w-full">
          <AboutContent />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
