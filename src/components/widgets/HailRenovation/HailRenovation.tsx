import ImageComparasion from "@/components/widgets/ComponentsOFDynamicPages/client/ImageComparasion";
import HailRenovationForm from "@/components/widgets/HailRenovation/client/HailRenovationForm";
import HailRenovationImage from "@/public/Images/HailRenovationImages/Image.jpeg";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";

const HailRenovationCO = () => {
  return (
    <main className="bg-zinc-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-950 mb-4 sm:mb-6">
            Hail Renovation
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-950 font-medium px-4">
            We are licensed professionals and can deal directly with insurance
            company for hail renovation needs.
          </p>
        </div>

        {/* Image Comparison Section */}
        <div className="max-w-3xl mx-auto relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
          {/* Compare Image Div */}
          <ImageComparasion vertical={false} />
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <div className="bg-slate-950 p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6 sm:mb-8">
              Get In Touch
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
          <div className="bg-sky-950 p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg border-2 border-zinc-100">
            <div className="mb-6 sm:mb-8">
              <span className="inline-block text-3xl sm:text-4xl text-white mb-3 sm:mb-4">
                <Phone className="w-8 h-8 sm:w-10 sm:h-10" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
                Call Us
              </h3>
              <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
                Need expert help with hail damage? Call us now for a quick
                response and professional assistance with your renovation needs.
              </p>
              <Link
                href="tel:+15878322945"
                className="inline-block text-base sm:text-lg font-semibold text-white border-b-2 border-white hover:border-sky-400 transition-colors"
              >
                +1 587 832 2945
              </Link>
            </div>
          </div>

          {/* Email Us */}
          <div className="bg-sky-950 p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg border-2 border-zinc-100">
            <div className="mb-6 sm:mb-8">
              <span className="inline-block text-3xl sm:text-4xl text-white mb-3 sm:mb-4">
                <Mail className="w-8 h-8 sm:w-10 sm:h-10" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
                Send Message
              </h3>
              <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
                Questions about hail damage repair? Send us an email, and
                we&apos;ll get back to you promptly with the information and
                support you need.
              </p>
              <div className="space-y-3 sm:space-y-4">
                <Link
                  href="mailto:info@singhexterior.ca"
                  className="block text-base sm:text-lg font-semibold text-white border-b-2 border-white hover:border-sky-400 transition-colors"
                >
                  info@singhexterior.ca
                </Link>
                <Link
                  href="mailto:singh@hailrenovation.com"
                  className="block text-base sm:text-lg font-semibold text-white border-b-2 border-white hover:border-sky-400 transition-colors"
                >
                  singh@hailrenovation.com
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HailRenovationCO;
