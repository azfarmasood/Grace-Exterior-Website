"use client";
import ContactUSForm from "@/components/widgets/ContactUs/client/ContactUSForm";
import Hero from "@/public/Images/Contact-US-Images/Image.jpeg";
import {
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import Link from "next/link";

const ContactUSSection = () => {
  return (
    <section>
      <div className="pb-6 sm:pb-10 pt-12 sm:pt-20 bg-zinc-100 px-4 sm:px-6">
        <h2 className="text-slate-950 lg:pb-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.88rem] font-semibold leading-tight md:leading-[4.25rem] text-center mb-6 sm:mb-0">
          Connect With Us
        </h2>

        <div
          style={{
            backgroundImage: `url(${Hero.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            position: "relative",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
          className="flex justify-center items-center sm:pt-10 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] relative"
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        <div className="text-center w-full my-8 sm:my-10 md:my-14">
          <h2 className="text-slate-950 text-2xl sm:text-3xl md:text-4xl lg:text-[2.88rem] font-semibold leading-tight md:leading-[4.25rem]">
            Let{"'"}s Transform Your Property Together
          </h2>
        </div>

        <div className="flex flex-wrap w-full">
          <section className="w-full">
            <div className="flex flex-col md:flex-row max-w-[75.00rem] m-auto gap-6 md:gap-0" id="div-2">
              <div className="w-full md:w-1/2 px-0 sm:px-4" id="div-3">
                <div className="bg-black w-full p-6 sm:p-8 md:p-12" id="div-4">
                  <div className="mb-6 flex flex-col">
                    <div className="mb-4">
                      <Phone className="w-6 h-6 sm:w-8 sm:h-8 stroke-1 text-white" />
                    </div>
                    <h3 className="text-white text-xl sm:text-[1.38rem] leading-7 font-semibold mb-3">
                      Call Us Today
                    </h3>
                    <p className="text-white/90 mb-6 text-sm sm:text-base">
                      Ready to start your exterior renovation project? Call us for expert consultation and free estimates.
                    </p>
                  </div>

                  <div className="text-base sm:text-lg text-white font-semibold">
                    <Link
                      href="tel:+14039739075"
                      className="border-b-2 inline-block border-white hover:border-[#E31E24] transition-colors"
                    >
                      +1 403-973-9075
                    </Link>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 px-0 sm:px-4" id="div-7">
                <div className="bg-black w-full p-6 sm:p-8 md:p-12" id="div-8">
                  <div className="mb-6 flex flex-col">
                    <div className="mb-4">
                      <Mail className="w-6 h-6 sm:w-8 sm:h-8 stroke-1 text-white" />
                    </div>
                    <h3 className="text-white text-xl sm:text-[1.38rem] leading-7 font-semibold mb-3">
                      Email Us
                    </h3>
                    <p className="text-white/90 mb-6 text-sm sm:text-base">
                      Have questions about our services? Send us a message and we{"'"}ll respond promptly with the information you need.
                    </p>
                  </div>

                  <div className="text-base sm:text-lg text-white font-semibold">
                    <Link
                      href="mailto:info@graceexterior.com"
                      className="border-b-2 inline-block border-white hover:border-[#E31E24] transition-colors"
                    >
                      info@graceexterior.com
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Contact Form Section */}
        <div className="max-w-[75.00rem] mx-auto mt-10 sm:mt-16 md:mt-20">
          <div className="flex flex-wrap">
            {/* Left Column - Form */}
            <div className="w-full md:w-1/2 mb-6 md:mb-0">
              <ContactUSForm />
            </div>

            {/* Right Column - Text */}
            <div className="w-full md:w-1/2">
              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center h-full">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.88rem] font-semibold leading-tight mb-4 sm:mb-6">
                  Your Vision, Our Expertise
                </h2>
                <p className="mb-6 sm:mb-8 text-sm sm:text-base">
                  At Grace Exterior, we{"'"}re committed to delivering exceptional exterior renovation services in Calgary. Whether you{"'"}re planning a complete exterior transformation or need specific services, our team is here to bring your vision to life with professional craftsmanship and attention to detail.
                </p>
                <div className="flex space-x-4 sm:space-x-6">
                  <Link href="#" aria-label="Facebook" className="text-black hover:text-[#E31E24] transition-colors">
                    <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                  <Link href="#" aria-label="Twitter" className="text-black hover:text-[#E31E24] transition-colors">
                    <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                  <Link href="#" aria-label="Instagram" className="text-black hover:text-[#E31E24] transition-colors">
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                  <Link href="#" aria-label="LinkedIn" className="text-black hover:text-[#E31E24] transition-colors">
                    <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUSSection;
