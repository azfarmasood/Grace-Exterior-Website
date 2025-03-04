import { MenuItem } from "@/components/types/Navbar"

export const serviceItems: MenuItem[] = [
  { 
    text: 'Roofing', 
    href: '/roofing',
    isDropdown: false, 
  },
  {
    text: "Exterior",
    href: "/exterior",
    isDropdown: true,
    dropItems: [
        {
            text: "Stucco",
            href: "/stucco"
        },
        {
          text: "Hardy Service",
          href: "/hardy"
        },
        {
            text: "Vinyl Siding",
            href: "/vinyl-siding"
        }, 
        {
          text: "Smart Board",
          href: "/smart-board"
        },
        {
          text: "Soffit Fascia",
          href: "/soffit-fascia"
        },
        {
          text: "Eavestrough",
          href: "/eavestrough"
        },
    ]
  },
]; 