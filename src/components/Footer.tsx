"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Share2,
  Link as LinkIcon,
  Briefcase,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-white">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-12">
        {/* Brand - Centered Stacked Logo in footer specifically */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          <Link
            href="/"
            className="flex flex-col items-center lg:items-start gap-4 group"
          >
            <div className="relative w-20 h-20 bg-white rounded-lg shadow-lg">
              <Image
                src="/logo.png"
                alt="Quality Control HVAC"
                fill
                sizes="80px"
                className="object-contain p-1 rounded-lg"
              />
            </div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-xl font-black tracking-tight text-white uppercase leading-none">
                Quality Control
              </span>
              <span className="text-[11px] font-black tracking-[0.25em] mt-2 text-red-500">
                HVAC LLC
              </span>
            </div>
          </Link>
          <p className="text-slate-400 leading-relaxed max-w-xs text-sm italic">
            &quot;Comfort you can count on.&quot; Reliable heating, cooling, and
            air quality solutions designed specifically for your space.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              className="p-3 bg-white/5 hover:bg-primary rounded-lg transition-all hover:-translate-y-1"
            >
              <Globe size={18} />
            </Link>
            <Link
              href="#"
              className="p-3 bg-white/5 hover:bg-primary rounded-lg transition-all hover:-translate-y-1"
            >
              <Briefcase size={18} />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[12px] font-black mb-8 border-l-4 border-accent pl-4 uppercase tracking-[0.2em] text-slate-300">
            Navigation
          </h4>
          <ul className="flex flex-col gap-4 text-sm font-medium">
            <li>
              <Link
                href="/"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Home Page
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Our Mission
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="text-slate-400 hover:text-white transition-colors"
              >
                HVAC Solutions
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[12px] font-black mb-8 border-l-4 border-accent pl-4 uppercase tracking-[0.2em] text-slate-300">
            Our Expertise
          </h4>
          <ul className="flex flex-col gap-4 text-sm font-medium">
            <li>
              <Link
                href="/services#ac"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Air Conditioning
              </Link>
            </li>
            <li>
              <Link
                href="/services#heating"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Heating Systems
              </Link>
            </li>
            <li>
              <Link
                href="/services#iaq"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Air Quality
              </Link>
            </li>
            <li>
              <Link
                href="/services#maintenance"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Maintenance
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-[12px] font-black mb-8 border-l-4 border-accent pl-4 uppercase tracking-[0.2em] text-slate-300">
            Contact
          </h4>
          <div className="flex flex-col gap-6">
            <a href="tel:***" className="flex items-start gap-4 group">
              <div className="p-3 bg-accent rounded-lg group-hover:scale-110 transition-transform">
                <Phone size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
                  Main Phone
                </span>
                <span className="text-lg font-black tracking-tight text-white">
                  ***
                </span>
              </div>
            </a>
            <a href="mailto:***" className="flex items-start gap-4 group">
              <div className="p-3 bg-primary rounded-lg group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
                  Support Email
                </span>
                <span className="text-base font-black tracking-tight text-white truncate max-w-[150px]">
                  ***
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 text-center text-slate-600 text-[11px] uppercase font-bold tracking-[0.2em]">
        <p>
          © {new Date().getFullYear()} Quality Control HVAC LLC. All rights
          reserved.
        </p>
        <p className="mt-2 text-slate-700">Expert Comfort Solutions</p>
      </div>
    </footer>
  );
}
