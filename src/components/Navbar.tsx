"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavItem } from "@/types";

const Navbar = () => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { 
      href: "/", 
      label: "Home", 
      topic: "Food Tech", 
      description: "Discover tech-enhanced recipes"
    },
    { 
      href: "/about", 
      label: "About", 
      topic: "AI & IoT", 
      description: "Our technology stack"
    },
    { 
      href: "/contact", 
      label: "Contact", 
      topic: "Tech Support", 
      description: "Get help with tech"
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="tech-gradient w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🍳</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Tech Food Blog</h1>
              <p className="text-sm text-gray-600">Where code meets cuisine</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 rounded-xl transition-all group ${
                    isActive 
                      ? "bg-green-100 text-green-800 border-2 border-green-300" 
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="font-semibold">{item.label}</span>
                    <span className={`text-xs ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
                      {item.topic}
                    </span>
                  </div>
                  
                  {/* Hover tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 
                                bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 
                                transition-opacity pointer-events-none whitespace-nowrap z-10">
                    {item.description}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                      <div className="border-4 border-transparent border-t-gray-800"></div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Tech Badge */}
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center px-4 py-2 bg-linear-to-r from-green-500 to-blue-500 
                           text-white rounded-full font-semibold text-sm">
              <span className="mr-2">🚀</span>
              Riffat's creation
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;