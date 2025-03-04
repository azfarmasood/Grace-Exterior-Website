"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import ServicesDropdownClient from "@/components/ui/servicedropdown";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MobileHeaderClient = () => {
  const pathname = usePathname();
  
  const isActive = (path: string) => {
    return pathname === path;
  };
  
  return (
    <nav>
      <div className="flex items-center gap-2">
        <Button variant="destructive" asChild>
          <Link href="tel:+14039739075">
            <Phone className="w-6 h-6 rouded-full" />
          </Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="default">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader className="relative z-10">
              <SheetTitle></SheetTitle>
              <SheetDescription></SheetDescription>
              <ul className="flex flex-col font-sans font-medium gap-8 pt-20 uppercase text-[14px] items-start">
                <li>
                  <Link 
                    href="/" 
                    className={isActive("/") ? "text-red-600 font-bold" : ""}
                  >
                    Home
                  </Link>
                </li>
                <li className="flex flex-col items-start">
                  <ServicesDropdownClient currentPath={pathname} />
                </li>
                <li>
                  <Link 
                    href="/hail-renovation" 
                    className={isActive("/hail-renovation") ? "text-red-600 font-bold" : ""}
                  >
                    Hail Renovation
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/gallery" 
                    className={isActive("/gallery") ? "text-red-600 font-bold" : ""}
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact-us" 
                    className={isActive("/contact-us") ? "text-red-600 font-bold" : ""}
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </SheetHeader>
            <SheetFooter>
              <SheetClose asChild></SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default MobileHeaderClient;