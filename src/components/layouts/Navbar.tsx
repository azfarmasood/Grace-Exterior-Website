import MobileHeader from "@/components/layouts/MobileHeader";
import { serviceItems } from "@/components/utils/NavItems"
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


const Navbar = () => {
  return (
    <header className="sticky font-sans top-0 z-50 w-full bg-white">
      <div className="sm:mx-auto flex lg:max-w-7xl w-full items-center justify-between lg:px-16 p-3 px-4">
        <Link href="/">
          <Image
            src="https://singhexterior.ca/wp-content/uploads/2023/10/Singh-Exterior-Horizontal-2048x727.png"
            alt="logo"
            width={100}
            height={100}
            className="lg:w-40 w-32"
          />
        </Link>

        <nav className="lg:flex hidden items-center">
          <ul className="flex items-center text-[13px] gap-4 tracking-widest uppercase font-medium">
            <div className="flex items-center gap-8 ">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="relative group">
                <div className="flex items-center gap-1 cursor-pointer">
                  <span>Services</span>
                  <ChevronDown className="w-4 h-4 cursor-pointer"/>
                </div>
                <div className="absolute top-full left-0 bg-transparent mt-7 group-hover:bg-white min-w-56 shadow-md z-20 max-h-0 overflow-hidden group-hover:max-h-[300px] group-hover:overflow-visible duration-1000">
                  <div className="opacity-0 group-hover:opacity-100 pt-8 pb-10 px-5 transition-opacity duration-500 delay-100">
                    <div className="flex flex-col capitalize">
                      {serviceItems.map((item, index) => (
                        <div key={index}>
                          {item.text === "Roofing" && (
                            <Link href="/roofing" className="hover:text-gray-600 text-base pb-1 block">Roofing</Link>
                          )}
                          
                          {item.text === "Exterior" && (
                            <div className="flex items-center gap-2 relative group/exterior mt-6 cursor-pointer">
                              <Link href="/exterior" className="hover:text-gray-600 text-base">Exterior</Link>
                              <ChevronDown className="w-4 h-4"/>
                              <div className="absolute shadow-md group-hover/exterior:block left-48 -top-5 pt-3 pb-8 bg-transparent group-hover/exterior:bg-white min-w-48 z-30  ml-2 max-h-0 overflow-hidden group-hover/exterior:max-h-[320px] group-hover/exterior:overflow-visible opacity-0 group-hover/exterior:opacity-100 duration-1000">
                                <ul className="opacity-0  group-hover/exterior:opacity-100 space-y-6 py-3 px-5 transition-opacity duration-500 delay-100">
                                  {item.dropItems?.map((subItem, subIndex) => (
                                    <li key={subIndex}>
                                      <Link href={`${subItem.href}`} className="hover:text-gray-600 text-base">{subItem.text}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <Link href="/hail-renovation">Hail Renovation</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </div>
            <button className="rounded-full hover:bg-black hover:text-white transition-all duration-500  border-black border-2 px-[26px] py-[11px]">
              <Link href="/get-a-quote">GET A QUOTE</Link>
            </button>
          </ul>
        </nav>
      <div className="lg:hidden block">
      <MobileHeader />
      </div>
      </div>
    </header>
  );
};

export default Navbar;
