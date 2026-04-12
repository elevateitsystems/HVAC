"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Failed to send message");

      router.push("/thank-you");
    } catch (err: any) {
      setError("Something went wrong. Please try calling us directly.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Title Header */}
      <section className="pt-36 lg:pt-48 pb-20 bg-slate-900 text-white border-b border-white/5">
        <div className="container mx-auto px-4 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight font-heading">Connect With us</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Have an HVAC emergency? Or just need a seasonal tune-up? Our team of experts is standing by to help you 24/7 with expert solutions.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Info cards */}
          <div className="space-y-10 text-center lg:text-left">
            <div>
              <h2 className="text-3xl lg:text-4xl font-black text-primary mb-10 font-heading tracking-tight">How To Reach Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-8 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-all shadow-sm">
                  <div className="p-3 bg-accent text-white w-fit rounded-lg mb-6 shadow-sm mx-auto lg:mx-0">
                    <Phone size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Direct Phone</h4>
                  <p className="text-[10px] text-slate-400 mb-4 font-bold uppercase tracking-[0.2em] leading-none">24/7 Assistance</p>
                  <a href="tel:***" className="text-2xl font-black text-primary hover:text-accent font-heading leading-none">Phone: ***</a>
                </div>

                <div className="p-8 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-all shadow-sm">
                  <div className="p-3 bg-primary text-white w-fit rounded-lg mb-6 shadow-sm mx-auto lg:mx-0">
                    <Mail size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Our Email</h4>
                  <p className="text-[10px] text-slate-400 mb-4 font-bold uppercase tracking-[0.2em] leading-none">Response within 24h</p>
                  <a href="mailto:***" className="text-base font-black text-primary hover:text-accent truncate block font-heading leading-none">Email: ***</a>
                </div>
              </div>
            </div>

            <div className="p-8 bg-primary text-white rounded-xl shadow-lg relative overflow-hidden">
              <h3 className="text-xl font-black mb-4 border-b border-white/10 pb-4 tracking-tight">Quality Control Standards</h3>
              <p className="text-sm border-l-2 border-accent pl-4 text-blue-100 leading-relaxed font-medium">
                We take pride in every repair and installation. Our mission is to make your space comfortable, efficient, and safe through reliable HVAC service.
              </p>
            </div>

            <div className="flex items-start gap-5 text-left border-t border-slate-100 pt-8">
              <div className="p-3 bg-slate-100 rounded-lg text-primary flex-shrink-0 border border-slate-200">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1 leading-none">Service Coverage</h4>
                <p className="text-base text-slate-500 font-medium">Providing high-quality HVAC care to our local community and surrounding areas.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 lg:p-14 rounded-xl shadow-xl border border-slate-100">
            <h3 className="text-2xl lg:text-3xl font-black text-primary mb-2 font-heading tracking-tight">Inquiry Portal</h3>
            <p className="text-slate-500 mb-10 font-medium">Fast support for your heating & cooling needs.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm font-bold border border-red-100">{error}</div>}
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Full Name</label>
                <input required name="name" type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-lg bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/10 transition-all font-bold text-slate-900 text-sm outline-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Email Address</label>
                  <input required name="email" type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-lg bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/10 transition-all font-bold text-slate-900 text-sm outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Phone Number</label>
                  <input required name="phone" type="tel" placeholder="(555) 000-0000" className="w-full px-6 py-4 rounded-lg bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/10 transition-all font-bold text-slate-900 text-sm outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Service Required</label>
                <select name="service" className="w-full px-6 py-4 rounded-lg bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/10 transition-all font-bold text-slate-900 text-sm outline-none">
                  <option>Air Conditioning Support</option>
                  <option>Heating System Repair</option>
                  <option>Indoor Air Quality</option>
                  <option>Maintenance Plan</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Details</label>
                <textarea name="message" rows={4} placeholder="How can we help today?" className="w-full px-6 py-4 rounded-lg bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/10 transition-all font-bold text-slate-900 text-sm resize-none outline-none"></textarea>
              </div>
              <button disabled={loading} type="submit" className="w-full btn-accent !py-5 !text-base !font-black rounded-lg shadow-md flex items-center justify-center gap-3 active:scale-95 group transition-all disabled:opacity-50 disabled:active:scale-100">
                {loading ? <><Loader2 className="animate-spin" size={18} /> Sending Details...</> : <>Submit Inquiry <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Maps Integration - FULL WIDTH */}
      <section className="w-full h-[450px] relative mt-12 grayscale-[0.2] hover:grayscale-0 transition-all duration-700">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280434247!2d-74.11976373974458!3d40.697403442434316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2s!4v1642845600000!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Quality Control HVAC Service Area"
        ></iframe>
      </section>

      <Footer />
    </main>
  );
}
