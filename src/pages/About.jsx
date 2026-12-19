import { motion } from "framer-motion";
import { ShieldCheck, Target, Eye, Users, Award, Sun, CheckCircle2 } from "lucide-react";

const team = [
  { name: "Abhiram Singh", role: "Founder & CEO", exp: "10+ years in solar", img: "https://i.pravatar.cc/150?img=11" },
  { name: "Priya Sharma", role: "Head of Operations", exp: "Ex-Tata Power", img: "https://i.pravatar.cc/150?img=5" },
  { name: "Rahul Verma", role: "Chief Engineer", exp: "500+ installations", img: "https://i.pravatar.cc/150?img=12" },
];

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "One +", label: "Years Experience" },
  { value: "5MW+", label: "Capacity Installed" },
  { value: "25", label: "Years Warranty" },
];

const timeline = [
  { year: "2015", title: "The Beginning", desc: "Started with a vision to make solar energy accessible to every Indian home." },
  { year: "2018", title: "Commercial Expansion", desc: "Expanded services to commercial buildings, schools, and hotels." },
  { year: "2021", title: "1000th Installation", desc: "Crossed the milestone of 500+ installations across multiple states." },
  { year: "2024", title: "MNRE Top Partner", desc: "Recognized as a top MNRE certified channel partner for PM Surya Ghar." },
];

export default function About() {
  return (
    <section className="section-padding max-w-7xl mx-auto overflow-hidden">
      
      {/* HERO SECTION */}
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brandGold/20 blur-3xl -z-10 rounded-full" />
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
        >
          Powering India's <span className="bg-brand-gradient bg-clip-text text-transparent">Solar Future</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg"
        >
          Since 2015, Abhiram Solar has been at the forefront of the clean energy revolution, helping families and businesses cut costs and carbon footprints.
        </motion.p>
      </div>

      {/* STATS STRIP */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
      >
        {stats.map((s, i) => (
          <div key={i} className="glass-card p-6 text-center border-t-4 border-t-brandGold">
            <p className="text-3xl font-bold text-brandGold mb-1">{s.value}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-400">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* MISSION / VISION / CERTIFICATIONS */}
      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {[
          { icon: Target, t: "Our Mission", d: "Make solar affordable for every Indian home and business with zero hidden costs." },
          { icon: Eye, t: "Our Vision", d: "A future where every rooftop in India generates clean, sustainable energy." },
          { icon: ShieldCheck, t: "Certifications", d: "MNRE certified, ISO 9001, Tata/Adani authorized channel partner." },
        ].map((x, i) => (
          <motion.div 
            key={x.t} 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="glass-card p-8 hover:-translate-y-2 transition duration-300 group"
          >
            <div className="w-14 h-14 rounded-xl bg-brandGold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <x.icon className="text-brandGold" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">{x.t}</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{x.d}</p>
          </motion.div>
        ))}
      </div>

      {/* TIMELINE (OUR JOURNEY) - FIXED FOR WHITE MODE */}
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          Our <span className="bg-brand-gradient bg-clip-text text-transparent">Journey</span>
        </h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-white/10 md:-translate-x-1/2 rounded-full" />
          
          <div className="space-y-12 md:space-y-0">
            {timeline.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-white dark:bg-navy border-4 border-brandGold shadow-lg transform -translate-x-1/2 md:-translate-x-1/2 z-10 mt-1.5 md:mt-0" />
                
                {/* Content Box */}
                <div className={`w-full md:w-1/2 pl-12 pr-4 md:px-8 py-2 ${
                  i % 2 === 0 ? "md:text-right" : "md:text-left"
                }`}>
                  <div className="glass-card p-6 inline-block w-full md:w-auto hover:border-brandGold/50 transition">
                    <span className="text-brandGold font-bold text-xl mb-1 block">{t.year}</span>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{t.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
                {/* Empty half for desktop spacing */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* TEAM SECTION */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold flex items-center justify-center gap-3 text-gray-900 dark:text-white">
            <Users className="text-brandGold" size={32} /> Meet Our Experts
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">The people behind your clean energy transition.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((m, i) => (
            <motion.div 
              key={m.name} 
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass-card p-8 text-center group hover:-translate-y-2 transition duration-300"
            >
              <div className="relative w-28 h-28 mx-auto mb-5 rounded-full p-1 bg-brand-gradient">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover rounded-full bg-white dark:bg-navy border-2 border-white dark:border-navy" />
                <div className="absolute bottom-0 right-0 bg-white dark:bg-navy p-1.5 rounded-full text-brandGold border border-gray-200 dark:border-none shadow-md">
                  <Award size={18} />
                </div>
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">{m.name}</p>
              <p className="text-sm text-brandGold font-medium mb-3">{m.role}</p>
              <p className="text-xs text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/5 py-1.5 px-4 rounded-full inline-block border border-gray-200 dark:border-white/10">{m.exp}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA BOTTOM */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="glass-card p-10 text-center relative overflow-hidden rounded-3xl bg-white dark:bg-transparent"
      >
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-brandBlue/10 dark:bg-brandBlue/20 blur-2xl rounded-full" />
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-brandGold/10 dark:bg-brandGold/20 blur-2xl rounded-full" />
        
        <Sun className="mx-auto text-brandGold mb-4 animate-glow" size={48} />
        <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900 dark:text-white">Ready to join the solar revolution?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">Save up to 90% on your electricity bills and get government subsidies up to ₹78,000.</p>
        <a href="/contact" className="btn-gradient inline-flex items-center gap-2 shadow-lg">
          Book Free Site Visit <CheckCircle2 size={18} />
        </a>
      </motion.div>

    </section>
  );
}