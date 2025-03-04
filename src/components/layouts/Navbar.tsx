import MobileHeader from "@/components/layouts/MobileHeader";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/Images/Logo/Logo1.png";
import NavLink from "./client/NavbarClient/NavLink";
import ServicesDropdown from "./client/NavbarClient/ServiceDropdown";

const Navbar = () => {
  return (
    <header className="sticky font-sans top-0 z-50 w-full bg-white h-[80px] flex items-center">
      <div className="sm:mx-auto flex lg:max-w-full w-full items-center justify-between lg:px-20 px-4">
        <Link href="/" className="flex items-center">
          <Image
            src={Logo.src}
            alt="logo"
            width={150}
            height={150}
            className="w-[200px] object-contain"
            priority
          />
        </Link>

        <nav className="lg:flex hidden items-center">
          <ul className="flex items-center text-[12px] gap-3 tracking-widest uppercase font-medium">
            <div className="flex items-center gap-5">
              <li>
                <NavLink href="/">Home</NavLink>
              </li>
              <li>
                <ServicesDropdown />
              </li>
              <li>
                <NavLink href="/hail-renovation">Hail Renovation</NavLink>
              </li>
              <li>
                <NavLink href="/gallery">Gallery</NavLink>
              </li>
              <li>
                <NavLink href="/contact-us">Contact Us</NavLink>
              </li>
            </div>
            <button className="rounded-full bg-[#E31E24] text-white hover:bg-black hover:text-white transition-all duration-500 px-6 py-3 text-[12px]">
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
