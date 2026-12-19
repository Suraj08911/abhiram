import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Zap, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

// Client ki personal info hatakar sirf generic project details rakhi hain
const projects = [
  { id: 1, title: "Residential Rooftop", city: "Jaipur", kw: 5, type: "Residential", img: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Boutique Hotel Installation", city: "Udaipur", kw: 25, type: "Commercial", img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Textile Factory Setup", city: "Surat", kw: 100, type: "Industrial", img: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Independent Villa Solar", city: "Lucknow", kw: 3, type: "Residential", img: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "School Campus Plant", city: "Ajmer", kw: 40, type: "Commercial", img: "https://images.unsplash.com/photo-1566093097221-ac2335b09e70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Manufacturing Unit", city: "Kanpur", kw: 150, type: "Industrial", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
];

const filters = ["All", "Residential", "Commercial", "Industrial"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <section className="section-padding max-w-7xl mx-auto min-h-screen">
      
      {/* HEADER */}
      <div className="text-center mb-12 relative">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Our <span className="bg-brand-gradient bg-clip-text text-transparent">Portfolio</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Explore our completed solar installations across residential, commercial, and industrial sectors.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              active === f
                ? "bg-brand-gradient text-white shadow-[0_0_20px_rgba(245,158,11,0.3)] scale-105"
                : "glass-card text-gray-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {list.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="glass-card group overflow-hidden relative flex flex-col"
            >
              {/* Image Container with Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-80" />
                
                {/* Capacity Badge */}
                <div className="absolute top-4 right-4 bg-brand-gradient text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Zap size={14} /> {p.kw} kW
                </div>
                
                {/* Type Badge */}
                <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 text-xs px-3 py-1 rounded-full text-white">
                  {p.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl mb-1 group-hover:text-brandGold transition">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1 mb-4">
                    <MapPin size={14} /> {p.city}, India
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                  <div>
                    <p className="text-xs text-gray-400">System Type</p>
                    <p className="text-white font-medium">On-Grid</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brandGold group-hover:text-navy transition cursor-pointer">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* BOTTOM CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }}
        className="mt-20 text-center glass-card p-10 rounded-3xl border-t-2 border-t-brandGold relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brandGold/10 via-transparent to-transparent opacity-50" />
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 relative z-10">Want a similar system for your property?</h2>
        <p className="text-gray-400 mb-8 relative z-10">Join 500+ satisfied customers who switched to clean energy.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
          <Link to="/contact" className="btn-gradient flex items-center justify-center gap-2">
            Get a Free Quote <CheckCircle2 size={18} />
          </Link>
          <Link to="/calculator" className="glass-card px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition text-white">
            Calculate Your Savings
          </Link>
        </div>
      </motion.div>

    </section>
  );
}