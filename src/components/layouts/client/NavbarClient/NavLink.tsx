'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavLinkProps {
  href: string
  children: React.ReactNode
}

const NavLink = ({ href, children }: NavLinkProps) => {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link 
      href={href} 
      className={`transition-colors duration-300 ${
        isActive 
          ? 'bg-[#E31E24] text-white px-3 py-1 rounded-md' 
          : 'hover:text-[#E31E24]'
      }`}
    >
      {children}
    </Link>
  )
}

export default NavLink