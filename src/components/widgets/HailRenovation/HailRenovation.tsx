import ImageComparasion from "@/components/widgets/ComponentsOFDynamicPages/client/ImageComparasion";
import HailRenovationForm from "@/components/widgets/HailRenovation/client/HailRenovationForm";
import HailRenovationImage from "@/public/Images/HailRenovationImages/Image.jpeg";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import ImageBefore from "../../../../public/Images/HailRenovationImages/ImageBefores.jpeg"
import ImageAfter from "../../../../public/Images/HailRenovationImages/ImageAfter.jpeg"

const HailRenovationCO = () => {
  return (
    <main className="bg-zinc-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-950 mb-4 sm:mb-6">
            Expert Hail Damage Restoration
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-950 font-medium px-4">
            Calgary&apos;s trusted experts in hail damage repair. We work directly with insurance companies to restore your property to its pre-damage condition with professional care and precision.
          </p>
        </div>

        {/* Image Comparison Section */}
        <div className="max-w-3xl mx-auto relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
          {/* Compare Image Div */}
          <ImageComparasion vertical={false} Image1={ImageBefore.src} Image2={ImageAfter.src} />
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <div className="bg-black p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6 sm:mb-8">
              Request a Free Assessment
            </h2>
            <HailRenovationForm />
          </div>

          {/* Image */}
          <div
            className="h-full min-h-[400px] bg-cover bg-center rounded-lg object-fill"
            style={{
              backgroundImage: `url("${HailRenovationImage.src}")`,
              backgroundSize: '100% 100%'
            }}
          />
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Call Us */}
          <div className="bg-black p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg border-2 border-zinc-100">
            <div className="mb-6 sm:mb-8">
              <span className="inline-block text-3xl sm:text-4xl text-white mb-3 sm:mb-4">
                <Phone className="w-8 h-8 sm:w-10 sm:h-10" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
                24/7 Emergency Response
              </h3>
              <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
                Experienced hail damage? Don{"'"}t wait. Contact Grace Exterior for immediate assessment and professional restoration services. We{"'"}re here to help protect your property.
              </p>
              <Link
                href="tel:+14039739075"
                className="inline-block text-base sm:text-lg font-semibold text-white border-b-2 border-white hover:border-[#E31E24] transition-colors"
              >
                +1 403-973-9075
              </Link>
            </div>
          </div>

          {/* Email Us */}
          <div className="bg-black p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg border-2 border-zinc-100">
            <div className="mb-6 sm:mb-8">
              <span className="inline-block text-3xl sm:text-4xl text-white mb-3 sm:mb-4">
                <Mail className="w-8 h-8 sm:w-10 sm:h-10" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
                Request Information
              </h3>
              <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
                Have questions about our hail damage restoration services? Contact us for detailed information about our process, insurance claims assistance, and free property assessments.
              </p>
              <Link
                href="mailto:info@graceexterior.com"
                className="block text-base sm:text-lg font-semibold text-white border-b-2 border-white hover:border-[#E31E24] transition-colors"
              >
                info@graceexterior.ca
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HailRenovationCO;
