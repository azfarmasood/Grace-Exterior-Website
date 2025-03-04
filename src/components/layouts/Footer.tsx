import Image from "next/image";
import Logo from "../../../public/Images/Logo/Logo1.png";
import SocialIcons from "../layouts/client/FooterClient/SocialIcons";
import FooterLink from "../layouts/client/FooterClient/FooterLink";

const Footer = () => {
  return (
    <footer className="mt-auto bg-white text-black py-16">
      <div className="container mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="w-48">
              <Image
                alt="Grace Exterior Logo"
                src={Logo}
                width={200}
                height={80}
                className="w-full"
              />
            </div>
            <p className="text-gray-600 max-w-md">
              At Grace Exterior, we specialize in transforming homes with expert
              stucco application and exterior renovations. Our commitment to
              quality and attention to detail ensures your property stands out
              with elegance and durability.
            </p>
            <SocialIcons />
          </div>

          {/* Visit Us */}
          <div className="space-y-8">
            <h4 className="text-2xl font-semibold text-[#E31E24]">Visit Us</h4>
            <p className="text-gray-600">93 martinview close NE. Calgary Alberta. T3J 2R8</p>

            <h4 className="text-2xl font-semibold text-[#E31E24]">
              Contact Us
            </h4>
            <ul className="space-y-2">
              <FooterLink href="tel:+15878322945" delay={0.1}>
                +1 403-973-9075
              </FooterLink>
              <FooterLink href="mailto:info@graceexterior.ca" delay={0.2}>
                info@graceexterior.com
              </FooterLink>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-2xl font-semibold mb-8 text-[#E31E24]">
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                { text: "Home", href: "/" },
                { text: "Hail Renovation", href: "/hail-renovation" },
                { text: "Contact Us", href: "/contact-us" },
                { text: "Get a Quote", href: "/get-a-quote" },
              ].map((link, index) => (
                <FooterLink
                  key={link.href}
                  href={link.href}
                  delay={index * 0.1}
                >
                  {link.text}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-2xl font-semibold mb-8 text-[#E31E24]">
              Our Services
            </h4>
            <ul className="space-y-2">
              {[
                { text: "Stucco", href: "/stucco" },
                { text: "Exterior Renovation", href: "/exterior" },
                { text: "Hardy Board", href: "/hardy" },
                { text: "Vinyl Siding", href: "/vinyl-siding" },
                { text: "Smart Board", href: "/smart-board" },
                { text: "Soffit & Fascia", href: "/soffit-fascia" },
                { text: "Eavestrough", href: "/eavestrough" },
              ].map((service, index) => (
                <FooterLink
                  key={service.href}
                  href={service.href}
                  delay={index * 0.1}
                >
                  {service.text}
                </FooterLink>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#E31E24]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 py-4">
            <p className="text-sm text-gray-600">
              Copyright © 2025 Grace Exterior, All rights reserved.
            </p>
            <p className="text-sm text-gray-600">
              Powered by{" "}
              <a
                href="https://impeccabletech.ca/"
                className="hover:text-[#E31E24] transition"
              >
                Impeccable Technology Solutions Inc
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
