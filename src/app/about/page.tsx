"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users, Trophy, Star, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const values = [
    { icon: <ShieldCheck size={28} />, title: "Honest Pricing", text: "No hidden fees, just straightforward quotes designed to fit your needs and budget." },
    { icon: <Users size={28} />, title: "Expert Team", text: "Regularly trained technicians specialized in the newest energy-efficient technologies." },
    { icon: <Trophy size={28} />, title: "Quality Guarantee", text: "We don't leave until your space is comfortable, efficient, and safe." },
    { icon: <Star size={28} />, title: "Reliability", text: "Whether it's the peak of summer or coldest winter night, we deliver fast solutions." }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero */}
      <section className="pt-36 lg:pt-48 pb-24 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 text-center lg:text-left">
              <span className="text-accent font-black uppercase tracking-[0.2em] text-[10px] mb-6 block">Our Mission</span>
              <h1 className="text-4xl lg:text-6xl font-black text-primary mb-8 tracking-tight font-heading leading-tight">
                Reliable Comfort For Every Home
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed font-medium capitalize lg:pr-10">
                When your home or business needs dependable comfort, you need an HVAC company that delivers fast service, honest pricing, and long-lasting solutions.
              </p>
            </div>
            <div className="lg:w-1/2 relative w-full">
              <div className="aspect-video relative rounded-xl overflow-hidden shadow-lg border-2 border-white">
                <Image 
                  src="/hero.png" 
                  alt="Comfortable Modern Home" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-lg shadow-xl border border-slate-100 hidden md:block">
                <p className="text-primary font-black text-2xl mb-1 italic">"Comfort You Can Count On"</p>
                <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest leading-none">Quality Control Mission</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl lg:text-5xl font-black text-primary mb-12 font-heading tracking-tight">Our Goal is Simple</h2>
          <div className="relative p-10 lg:p-14 bg-slate-50 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xl lg:text-2xl text-slate-700 leading-normal font-semibold italic border-l-4 border-accent pl-8 text-left">
              "To make your space comfortable, efficient, and safe. We specialize in keeping indoor environments comfortable year-round with expert heating, cooling and air quality services designed specifically for you."
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-primary text-white border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((v, i) => (
              <div key={i} className="flex flex-col gap-5 text-center md:text-left">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-accent mx-auto md:mx-0 shadow-inner">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight">{v.title}</h3>
                <p className="text-blue-100 leading-relaxed text-sm font-medium">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Banner */}
      <section className="py-24 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-black text-primary mb-6 font-heading tracking-tight leading-tight">Ready To Experience Dependable Service?</h2>
          <p className="text-lg text-slate-500 mb-10 font-medium max-w-2xl mx-auto">Our technicians are ready to diagnose, repair, or install your next HVAC solution today. Reach out to our customer support team for expert assistance.</p>
          <div className="flex justify-center">
            <Link href="/contact" className="btn-accent flex items-center justify-center gap-2 group shadow-none !px-12">
              Get In Touch <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
