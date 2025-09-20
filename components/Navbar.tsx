// components/Navbar.tsx

"use client"; // Required for using the usePathname hook

import Link from "next/link";
import { usePathname } from "next/navigation"; // Import hook to get current URL path

// Define your navigation links in an array for easier management
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const pathname = usePathname(); // Get the current path

  return (
    // This is the container for the desktop navigation links
    <div className="hidden md:flex items-center gap-x-8">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            href={link.href}
            key={link.name}
            className={`
              text-lg 
              font-medium 
              relative
              transition-colors 
              duration-300
              ${isActive ? "text-white" : "text-zinc-400 hover:text-white"}
            `}
          >
            {link.name}
            
            {/* Underline effect for the active link */}
            {isActive && (
              <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-white" />
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default Navbar;