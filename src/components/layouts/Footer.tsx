import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-auto bg-slate-950 text-white py-16">
      <div className="container mx-auto px-8 md:px-12 lg:px-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="w-48">
              <Image
                alt="Singh Exterior Logo"
                src="https://singhexterior.ca/wp-content/uploads/2024/08/Singh-Exterior-white.png"
                width={200}
                height={80}
                className="w-full"
              />
            </div>
            <p className="text-neutral-300 max-w-md">
              At Singh Contracting & Exterior, we understand the importance of a sturdy roof
              and a well-maintained exterior for your residential and multi-family properties
            </p>
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-gray-300 transition">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 320 512">
                  <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 512 512">
                  <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"/>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 576 512">
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 448 512">
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Visit Us */}
          <div className="space-y-8">
            <h4 className="text-2xl font-semibold">Visit Us</h4>
            <p className="text-neutral-300">Calgary, Canada</p>
            
            <h4 className="text-2xl font-semibold">Contact Us</h4>
            <ul className="space-y-2">
              <li>
                <a href="tel:+15878322945" className="text-neutral-300 hover:text-white transition">
                  +1 587 832 2945
                </a>
              </li>
              <li>
                <a href="mailto:info@singhexterior.ca" className="text-neutral-300 hover:text-white transition">
                  info@singhexterior.ca
                </a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-2xl font-semibold mb-8">Explore</h4>
            <ul className="space-y-2">
              <li>
                <a href="http://singhexterior.ca/" className="text-neutral-300 hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="http://singhexterior.ca/hail-renovation/" className="text-neutral-300 hover:text-white transition">
                  Hail Renovation
                </a>
              </li>
              <li>
                <a href="http://singhexterior.ca/contact-us/" className="text-neutral-300 hover:text-white transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="http://singhexterior.ca/get-a-quote/" className="text-neutral-300 hover:text-white transition">
                  Get a quote
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-2xl font-semibold mb-8">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/roofing" className="text-neutral-300 hover:text-white transition">
                  Roofing
                </Link>
              </li>
              <li>
                <Link href="/exterior" className="text-neutral-300 hover:text-white transition">
                  Exterior
                </Link>
              </li>
              <li>
                <Link href="/stucco" className="text-neutral-300 hover:text-white transition">
                  Stucco
                </Link>
              </li>
              <li>
                <Link href="/hardy-service" className="text-neutral-300 hover:text-white transition">
                  Hardy
                </Link>
              </li>
              <li>
                <Link href="/vinyl-siding" className="text-neutral-300 hover:text-white transition">
                  Vinyl Siding
                </Link>
              </li>
              <li>
                <Link href="/smart-board" className="text-neutral-300 hover:text-white transition">
                  Smart Board
                </Link>
              </li>
              <li>
                <Link href="/soffit-fascia" className="text-neutral-300 hover:text-white transition">
                  Soffit Fascia
                </Link>
              </li>
              <li>
                <Link href="/eavestrough" className="text-neutral-300 hover:text-white transition">
                  Eavestrough
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 py-4">
            <p className="text-sm text-neutral-300">
              Copyright © 2024 Singh Exterior, All rights reserved.
            </p>
            <p className="text-sm text-neutral-300">
              Powered by{" "}
              <a
                href="https://impeccabletech.ca/"
                className="hover:text-white transition"
              >
                Impeccable Technology Solutions Inc
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
