import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Award, Zap, Users, PlayCircle, Star } from "lucide-react";

// Purane components (agar yeh exist nahi karte, toh inhe hata dein)
import Services from "../components/home/Services";
import WhyUs from "../components/home/WhyUs";
import Scroller from "../components/home/scroller";
import CTA from "../components/home/CTA";


const stats = [
  { value: "500+", label: "Installations", suffix: "" },
  { value: "90", label: "Bill Savings", suffix: "%" },
  { value: "25", label: "Year Warranty", suffix: "Yr" },
  { value: "4.9", label: "Customer Rating", suffix: "★" },
];

const previewTestimonials = [
  { name: "Rakesh Sharma", city: "Jaipur", text: "Bill ₹4,500 se ₹300 ho gaya. Installation 4 din mein ho gaya.", rating: 5 },
  { name: "Meena Verma", city: "Lucknow", text: "Subsidy ka poora paperwork inhone kiya. Bahut professional team hai.", rating: 5 },
  { name: "Anil Gupta", city: "Surat", text: "Factory ke liye 100kW lagwaya. ROI 3 saal mein aa gaya.", rating: 5 },
];

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden section-padding min-h-[85vh] flex items-center pt-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brandBlue/30 blur-[120px] rounded-full animate-pulse" />
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
          >
            Power Your Home with <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-brandBlue via-brandPurple to-brandGold bg-clip-text text-transparent">
              Infinite Solar Energy
            </span>
          </motion.h1>

          <motion.div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/calculator" className="btn-gradient flex items-center justify-center gap-2 text-lg px-8 py-4">
              Calculate Your Savings <ArrowRight size={20} />
            </Link>
            <Link to="/projects" className="glass-card px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition flex items-center justify-center gap-2 text-lg">
              <PlayCircle size={20} /> View Projects
            </Link>
          </motion.div>

          <motion.div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="glass-card p-6 relative group hover:-translate-y-2 transition">
                <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400 mb-1">
                  {s.value}<span className="text-brandGold text-2xl">{s.suffix}</span>
                </p>
                <p className="text-sm text-gray-400 font-medium">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Scroller/>

      <Services />
      <WhyUs />

      {/* TESTIMONIALS PREVIEW */}
      <section className="section-padding bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">
            What Our <span className="bg-brand-gradient bg-clip-text text-transparent">Customers Say</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {previewTestimonials.map((t, i) => (
              <div key={i} className="glass-card p-6 text-left">
                <div className="flex gap-1 mb-3 text-brandGold">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
          
          <Link to="/testimonials" className="inline-flex items-center gap-2 text-brandGold hover:text-white transition font-semibold">
            View All Reviews <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}