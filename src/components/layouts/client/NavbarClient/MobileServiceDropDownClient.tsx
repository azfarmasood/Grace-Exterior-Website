"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { serviceItems } from "@/components/utils/NavItems";

interface ServicesDropdownProps {
  currentPath?: string;
}

const ServicesDropdownClient = ({ currentPath = '' }: ServicesDropdownProps) => {
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState<number[]>([]);

  const toggleSubMenu = (index: number) => {
    setOpenSubMenus((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };
  
  const isActive = (path: string) => {
    return currentPath === path;
  };

  // Check if any service item matches the current path
  const isServicesActive = serviceItems.some(item => 
    isActive(item.href) || 
    (item.dropItems && item.dropItems.some(subItem => isActive(subItem.href)))
  );

  return (
    <div className="w-full">
      <div className="flex items-start gap-2">
        <span
          onClick={() => setShowServicesDropdown(!showServicesDropdown)}
          className={`cursor-pointer ${isServicesActive ? "text-red-600 font-bold" : ""}`}
        >
          Services
        </span>
        <button className="focus:outline-none">
          <ChevronDown
            onClick={() => setShowServicesDropdown(!showServicesDropdown)}
            className={`h-4 w-4 transition-transform duration-200 ${
              showServicesDropdown ? "rotate-180" : ""
            } ${isServicesActive ? "text-red-600" : "text-gray-700"}`}
          />
        </button>
      </div>
      {showServicesDropdown && (
        <ul className="ml-4 space-y-4 mt-2 flex flex-col gap-2 items-start">
          {serviceItems.map((item, index) => (
            <li key={index} className="w-full text-left h-full">
              {item.dropItems ? (
                <div className="w-full">
                  <div className="flex items-center gap-2">
                    <Link
                      href={item.href}
                      className={`text-sm ${isActive(item.href) ? "text-red-600 font-bold" : ""}`}
                    >
                      {item.text}
                    </Link>
                    <button
                      onClick={() => toggleSubMenu(index)}
                      className="focus:outline-none"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          openSubMenus.includes(index) ? "rotate-180" : ""
                        } ${isActive(item.href) ? "text-red-600" : "text-gray-700"}`}
                      />
                    </button>
                  </div>

                  {openSubMenus.includes(index) && (
                    <ul className="space-y-4 ml-4 mt-4 flex flex-col">
                      {item.dropItems.map((subItem, subIndex) => (
                        <li key={subIndex} className="w-full text-left">
                          <Link
                            href={subItem.href}
                            className={`text-sm ${isActive(subItem.href) ? "text-red-600 font-bold" : ""}`}
                          >
                            {subItem.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`text-sm ${isActive(item.href) ? "text-red-600 font-bold" : ""}`}
                >
                  {item.text}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ServicesDropdownClient;