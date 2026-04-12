"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Phone, ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <section className="min-h-screen flex items-center justify-center pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-xl text-center">
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-8 shadow-sm border border-green-100/50">
            <CheckCircle size={36} />
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-black text-primary mb-6 font-heading tracking-tight leading-tight">Thank You!</h1>
          <p className="text-xl text-slate-500 mb-10 font-medium">
            Your request has been received. One of our HVAC experts will reach out to you shortly.
          </p>
          
          <div className="bg-slate-50 p-8 lg:p-12 rounded-xl border border-slate-100 mb-10 flex flex-col items-center gap-6 shadow-sm">
            <div className="p-3 bg-accent text-white rounded-lg shadow-md">
              <Phone size={24} />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-black text-primary uppercase tracking-[0.2em] leading-none">Emergency Service</h3>
              <p className="text-sm text-slate-500 font-bold mb-0">For immediate support, please call the priority line found in our website header.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/" className="btn-primary flex items-center justify-center gap-2 text-[12px] !px-8 shadow-none">
              <ArrowLeft size={16} /> Back to Portal
            </Link>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
              <Heart size={16} className="text-red-500" />
              <span>Expert Care</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
