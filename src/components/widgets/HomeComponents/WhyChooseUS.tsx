import WhyChooseUsContent from './client/whyChooseUsClient/WhyChooseClient';

const WhyChooseUSSection = () => {
  return (
    <section className="w-full">
      <div className="flex bg-white min-h-screen flex-col-reverse lg:flex-row items-center justify-center w-full relative z-10">
        <WhyChooseUsContent />
      </div>
    </section>
  );
};

export default WhyChooseUSSection;
