"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Wind, Flame, ShieldCheck, Leaf, ArrowRight } from "lucide-react";

const serviceSections = [
  {
    title: "Air Conditioning Services",
    id: "ac",
    desc: "Hot weather shouldn't mean uncomfortable indoor temperatures. Whether your system needs a quick repair or a full replacement, we'll help you stay cool and lower your energy costs.",
    items: [
      "Central air conditioning installation and replacement",
      "AC repairs and troubleshooting",
      "Seasonal tune-ups and preventative maintenance",
      "Energy-efficient system upgrades",
      "Thermostat installation and smart thermostat setup"
    ],
    img: "/ac.png",
    icon: <Wind className="text-blue-500" size={24} />
  },
  {
    title: "Heating Services",
    id: "heating",
    desc: "When temperatures drop, you need reliable heat you can trust. We ensure your heating system runs safely, efficiently, and reliably all winter long.",
    items: [
      "Furnace installation and replacement",
      "Furnace and boiler repair",
      "Heat pump services",
      "Seasonal heating maintenance",
      "Emergency no-heat service"
    ],
    img: "/heating.png",
    icon: <Flame className="text-red-500" size={24} />
  },
  {
    title: "Indoor Air Quality Solutions",
    id: "iaq",
    desc: "Comfort isn't just about temperature—it's about the air you breathe. Our goal is to create a clearer, healthier indoor environment for your family or employees.",
    items: [
      "Air purifier and filtration systems",
      "Humidifier and dehumidifier installation",
      "Duct cleaning and sealing",
      "Ventilation system upgrades"
    ],
    img: "/hero.png",
    icon: <Leaf className="text-green-500" size={24} />
  },
  {
    title: "Preventative Maintenance Plans",
    id: "maintenance",
    desc: "Regular maintenance is the key to avoiding costly breakdowns and extending the life of your HVAC system. Enjoy peace of mind every season.",
    items: [
      "Improve energy efficiency",
      "Reduce unexpected repairs",
      "Extend equipment lifespan",
      "Maintain manufacturer warranties",
      "Keep your home comfortable year-round"
    ],
    img: "/heating.png",
    icon: <ShieldCheck className="text-amber-500" size={24} />
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Header */}
      <section className="bg-slate-900 pt-36 lg:pt-48 pb-24 text-white">
        <div className="container mx-auto px-4 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight font-heading">Complete HVAC Solutions</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            From new installations to emergency repairs, we provide complete residential and light commercial services designed to fit your needs and budget.
          </p>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="py-24">
        <div className="container mx-auto px-4 space-y-24">
          {serviceSections.map((section, index) => (
            <div key={section.id} id={section.id} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md border border-slate-100">
                  <Image 
                    src={section.img} 
                    alt={section.title} 
                    fill 
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-6 left-6 p-2.5 bg-white/95 backdrop-blur-sm rounded-lg shadow-sm border border-white/20">
                    {section.icon}
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <span className="text-accent font-black uppercase tracking-[0.2em] text-[10px] mb-4 block">Our Expertise</span>
                <h2 className="text-3xl lg:text-4xl font-black text-primary mb-6 tracking-tight font-heading">
                  {section.title}
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                  {section.desc}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {section.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-accent flex-shrink-0" size={16} />
                      <span className="text-slate-800 font-bold text-sm tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>

                <Link href="/contact" className="btn-accent inline-flex items-center justify-center gap-2 group w-full sm:w-auto shadow-none">
                  Inquire For Service <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust CTA */}
      <section className="bg-slate-50 py-24 border-y border-slate-100 mb-20 text-center">
        <div className="container mx-auto px-4 max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-black text-primary mb-8 font-heading px-4 tracking-tight">Get The Job Done Right</h2>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
            Our experienced technicians are trained to diagnose problems quickly and recommend practical solutions that fit your budget.
          </p>
          <div className="flex justify-center">
            <Link href="/contact" className="btn-primary !px-12 !py-5 !text-lg !font-black !rounded-lg bg-primary text-white hover:bg-primary-dark transition-all shadow-xl">
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
