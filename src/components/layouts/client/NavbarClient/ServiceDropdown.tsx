'use client'

import { serviceItems } from "@/components/utils/NavItems"
import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const ServicesDropdown = () => {
  const pathname = usePathname()

  const getLinkClass = (href: string) => {
    const isActive = pathname === href
    return `text-base transition-colors duration-300 ${
      isActive 
        ? 'bg-[#E31E24] text-white px-3 py-2 rounded-md inline-block' 
        : 'hover:text-[#E31E24]'
    }`
  }

  return (
    <div className="relative group">
      <div className="flex items-center gap-1 cursor-pointer hover:text-[#E31E24] transition-colors duration-300">
        <span className={`font-bold ${pathname.includes('/roofing') || pathname.includes('/exterior') ? 'text-[#E31E24]' : ''}`}>
          Services
        </span>
        <ChevronDown className="w-4 h-4 cursor-pointer"/>
      </div>
      <div className="absolute top-full left-0 bg-transparent mt-7 group-hover:bg-white min-w-56 shadow-md z-20 max-h-0 overflow-hidden group-hover:max-h-[300px] group-hover:overflow-visible duration-1000">
        <div className="opacity-0 group-hover:opacity-100 pt-8 pb-10 px-5 transition-opacity duration-500 delay-100">
          <div className="flex flex-col capitalize">
            {serviceItems.map((item, index) => (
              <div key={index}>
                {item.text === "Roofing" && (
                  <Link 
                    href="/roofing" 
                    className={getLinkClass('/roofing')}
                  >
                    Roofing
                  </Link>
                )}
                
                {item.text === "Exterior" && (
                  <div className="flex items-center gap-2 relative group/exterior mt-6 cursor-pointer">
                    <Link 
                      href="/exterior" 
                      className={getLinkClass('/exterior')}
                    >
                      Exterior
                    </Link>
                    <ChevronDown className="w-4 h-4"/>
                    <div className="absolute shadow-md group-hover/exterior:block left-48 -top-5 pt-3 pb-8 bg-transparent group-hover/exterior:bg-white min-w-48 z-30 ml-2 max-h-0 overflow-hidden group-hover/exterior:max-h-[320px] group-hover/exterior:overflow-visible opacity-0 group-hover/exterior:opacity-100 duration-1000">
                      <ul className="opacity-0 group-hover/exterior:opacity-100 space-y-6 py-3 px-5 transition-opacity duration-500 delay-100">
                        {item.dropItems?.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <Link 
                              href={`${subItem.href}`} 
                              className={getLinkClass(subItem.href)}
                            >
                              {subItem.text}
                            </Link>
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
    </div>
  )
}

export default ServicesDropdown