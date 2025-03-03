import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react";
import ServicesDropdown from "@/components/ui/servicedropdown";
import Link from "next/link";

const MobileHeader = () => {
    return (
      <nav>
        <div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="default"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader className="relative z-10">
                <SheetTitle></SheetTitle>
                <SheetDescription>
  
                </SheetDescription>
                <ul className="flex flex-col font-sans font-medium gap-8 pt-20 uppercase text-[14px] items-start">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li className="flex flex-col items-start">
                    <ServicesDropdown />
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
                </ul>
              </SheetHeader>
              <SheetFooter>
                <SheetClose asChild>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
      </div>
      </nav>
    )
  }

  export default MobileHeader