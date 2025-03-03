import HeroSection from "@/components/widgets/HomeComponents/Hero";
import AboutSection from "@/components/widgets/HomeComponents/About";
import ServiceSection from "@/components/widgets/HomeComponents/Services";
import WhyChooseUSSection from "@/components/widgets/HomeComponents/WhyChooseUS";
import GetStartedSection from "@/components/widgets/HomeComponents/GetStarted";
import WhatOurClientsSaySection from "@/components/widgets/HomeComponents/WhatOurClientsSay";
import OurPartnersSection from "@/components/widgets/HomeComponents/OurPartners";

const Home = () => {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <WhyChooseUSSection />
      <GetStartedSection />
      <WhatOurClientsSaySection />
      <OurPartnersSection />
    </main>
  );
};

export default Home;
