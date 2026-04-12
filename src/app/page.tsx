"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { 
  CheckCircle2, 
  Wind, 
  ShieldCheck, 
  ChevronRight, 
  Timer,
  Zap,
  ArrowRight,
  Flame,
} from "lucide-react";

export default function Home() {
  const previewServices = [
    { title: "Cooling", icon: <Wind />, href: "/services#ac", color: "blue" },
    { title: "Heating", icon: <Flame />, href: "/services#heating", color: "red" },
    { title: "Air Quality", icon: <Zap />, href: "/services#iaq", color: "blue" },
    { title: "Maintenance", icon: <ShieldCheck />, href: "/services#maintenance", color: "amber" }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:h-screen flex items-center pt-32 lg:pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/hero.png" 
            alt="Modern Residential Comfort" 
            fill 
            sizes="100vw"
            className="object-cover brightness-[0.35]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <span className="inline-block py-1.5 px-4 bg-accent rounded-md text-[10px] font-black tracking-[0.3em] uppercase mb-6 shadow-2xl">
              Precision HVAC Solutions
            </span>
            <h1 className="text-4xl lg:text-7xl font-black leading-tight mb-8 tracking-tight font-heading">
              Dependable <span className="text-blue-400">Comfort</span> <br className="hidden lg:block"/>
              Custom <span className="text-red-500">Service</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-xl font-medium">
              We provide fast service, honest pricing, and expert heating, cooling, and air quality solutions designed for your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="btn-accent flex items-center justify-center gap-2 group shadow-none">
                Our Services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="btn-primary flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm shadow-none">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <div className="w-full bg-slate-50 border-y border-slate-100 py-12 lg:py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Timer />, label: "Fast Service", sub: "Rapid diagnostics & repair" },
            { icon: <ShieldCheck />, label: "Honest Pricing", sub: "Clear, upfront solutions" },
            { icon: <Zap />, label: "Energy Efficient", sub: "Lower your monthly bills" }
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-4 lg:justify-center">
              <div className="w-12 h-12 bg-white text-accent flex items-center justify-center rounded-lg shadow-sm flex-shrink-0 border border-slate-100">
                {stat.icon}
              </div>
              <div>
                <h4 className="text-lg font-black text-slate-900 leading-tight">{stat.label}</h4>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mt-1">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overview / Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-5/12 relative">
              <div className="aspect-[4/5] relative rounded-xl overflow-hidden shadow-lg border-2 border-slate-100">
                <Image 
                  src="/heating.png" 
                  alt="Expert Technician at work" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover" 
                />
              </div>
              <div className="absolute top-6 -left-6 bg-white p-5 rounded-lg shadow-xl border border-slate-100 hidden xl:block">
                <p className="text-accent font-black text-2xl leading-tight text-center">100%<br/><span className="text-primary text-[10px] font-black uppercase tracking-widest">Satisfied</span></p>
              </div>
            </div>
            
            <div className="lg:w-7/12">
              <h2 className="text-3xl lg:text-5xl font-black text-primary mb-8 tracking-tight font-heading leading-tight">Reliability That Lasts.</h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                Whether it's the peak of summer or the coldest winter night, our mission is simple: <strong>make your space comfortable, efficient, and safe.</strong> We specialize in residential and light commercial HVAC solutions built on trust and professional expertise.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {["New Installations", "Emergency Repairs", "Boiler Experts", "Smart Control Setup"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-accent" size={18} />
                    <span className="font-bold text-slate-800 text-sm tracking-tight">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-black hover:text-accent transition-colors hover:translate-x-1 decoration-accent decoration-2 underline-offset-4">
                Explore Our Mission <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Preview Grid */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative border-y border-white/5">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl lg:text-5xl font-black mb-16 tracking-tight font-heading">Solutions For Every Season</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {previewServices.map((service, i) => (
              <Link key={i} href={service.href} className="flex flex-col items-center bg-white/5 p-10 rounded-xl border border-white/5 hover:bg-white/10 transition-all hover:-translate-y-2 group text-center">
                <div className={`w-14 h-14 flex items-center justify-center rounded-lg mb-6 group-hover:scale-110 transition-transform ${service.color === 'red' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-black mb-1">{service.title}</h3>
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest group-hover:text-white transition-colors">Details</span>
              </Link>
            ))}
          </div>
          <Link href="/services" className="btn-accent shadow-none">View All HVAC Services</Link>
        </div>
      </section>

      {/* Immediate CTA Section */}
      <section className="py-24 bg-primary text-white overflow-hidden shadow-inner">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl lg:text-5xl font-black mb-8 tracking-tight font-heading leading-tight">Need Service The Same Day?</h2>
            <p className="text-lg font-medium mb-10 text-blue-100">Our technicians are standing by to keep your space comfortable, year-round.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact" className="btn-accent !px-16 !py-5 !text-lg !font-black !rounded-lg bg-white text-primary hover:bg-blue-50 border-none transition-all shadow-xl">
                Get In Touch Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
