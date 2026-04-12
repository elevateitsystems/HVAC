"use client";

import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const headerBgStyle = !isHome || scrolled 
    ? "bg-white shadow-sm py-2" 
    : "bg-transparent py-4";
  
  const textColorStyle = !isHome || scrolled 
    ? "text-slate-700" 
    : "text-white";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${headerBgStyle}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Horizontal Logo */}
        <Link href="/" className="flex items-center gap-3 group transition-transform">
          <div className="relative w-12 h-12">
            <Image 
              src="/logo.png" 
              alt="Quality Control HVAC" 
              fill 
              sizes="(max-width: 768px) 48px, 48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className={`text-base lg:text-lg font-black tracking-tight leading-none ${!isHome || scrolled ? "text-primary" : "text-white"}`}>QUALITY CONTROL</span>
            <span className={`text-[9px] font-bold tracking-[0.2em] mt-0.5 ${!isHome || scrolled ? "text-accent" : "text-white/90"}`}>HVAC LLC</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              href={link.href} 
              className={`text-[12px] font-bold uppercase tracking-widest hover:text-accent transition-colors ${textColorStyle}`}
            >
              {link.name}
            </Link>
          ))}
          {/* Main Global Contact Button */}
          <Link href="/contact" className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-lg font-bold shadow-md shadow-accent/10 transition-all hover:-translate-y-0.5 active:scale-95 text-xs">
            <Phone size={14} fill="currentColor" />
            <span>Phone: ***</span>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 rounded-lg transition-colors ${!isHome || scrolled ? "bg-slate-100 text-slate-900" : "bg-white/10 text-white"}`}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`lg:hidden fixed inset-0 top-[65px] bg-white z-[49] transition-all duration-500 transform ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}>
        <div className="flex flex-col p-8 gap-6 h-full justify-center text-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              onClick={() => setIsOpen(false)} 
              href={link.href} 
              className="font-black text-slate-900 border-b border-slate-50 pb-4 hover:text-primary transition-colors text-lg"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-4 mt-4">
            <Link onClick={() => setIsOpen(false)} href="/contact" className="flex items-center justify-center gap-3 bg-accent text-white p-4 rounded-xl font-black shadow-xl">
              <Phone size={20} fill="currentColor" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
