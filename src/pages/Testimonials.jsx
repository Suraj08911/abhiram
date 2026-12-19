import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Yahan aap apne saare reviews add kar sakte hain
const allTestimonials = [
  { id: 1, name: "Rakesh Sharma", city: "Jaipur", type: "Residential", text: "Bill ₹4,500 se ₹300 ho gaya. Installation 4 din mein ho gaya. Highly recommended!", rating: 5 },
  { id: 2, name: "Meena Verma", city: "Lucknow", type: "Residential", text: "Subsidy ka poora paperwork inhone kiya. Bahut professional team hai.", rating: 5 },
  { id: 3, name: "Anil Gupta", city: "Surat", type: "Industrial", text: "Factory ke liye 100kW lagwaya. ROI 3 saal mein aa gaya. Great work!", rating: 5 },
  { id: 4, name: "Sanjay Singh", city: "Varanasi", type: "Commercial", text: "Hotel ke liye lagwaya. Bijli ka bill aadha ho gaya hai. Service bahut acchi hai.", rating: 4 },
  { id: 5, name: "Pooja Yadav", city: "Delhi", type: "Residential", text: "Team time par aayi aur kaam ekdum clean kiya. Paisa vasool.", rating: 5 },
  { id: 6, name: "Vikram Malhotra", city: "Kanpur", type: "Industrial", text: "Machinery ke liye best solution. Power cut ka koi tension nahi hai ab.", rating: 5 },
];

export default function Testimonials() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Residential", "Commercial", "Industrial"];

  const filteredReviews = filter === "All" 
    ? allTestimonials 
    : allTestimonials.filter(t => t.type === filter);

  return (
    <section className="section-padding max-w-7xl mx-auto min-h-screen">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Customer <span className="bg-brand-gradient bg-clip-text text-transparent">Stories</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Discover why 500+ families and businesses trust Abhiram Solar for their energy needs.
        </p>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              filter === cat
                ? "bg-brand-gradient text-white shadow-lg scale-105"
                : "glass-card text-gray-300 hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* TESTIMONIALS GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 relative group hover:bg-white/10 transition"
          >
            <Quote className="absolute top-4 right-4 text-brandGold/20 group-hover:text-brandGold/40 transition" size={40} />
            
            <div className="flex gap-1 mb-4 text-brandGold">
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} size={16} fill="currentColor" />
              ))}
            </div>
            
            <p className="text-gray-200 italic mb-6 relative z-10">"{t.text}"</p>
            
            <div className="flex items-center gap-3 border-t border-white/10 pt-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brandBlue to-brandGold flex items-center justify-center font-bold text-white">
                {t.name[0]}
              </div>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-gray-400">{t.city} • {t.type}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}