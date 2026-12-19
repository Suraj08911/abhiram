import { motion } from "framer-motion";
import { services } from "../../data/services";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <section className="section-padding max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Our <span className="bg-brand-gradient bg-clip-text text-transparent">Solar Services</span>
        </h2>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          From rooftop homes to factory-scale plants — we handle everything end to end.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 hover:border-brandGold/40 hover:-translate-y-1 transition"
          >
            <s.icon size={36} className="text-brandGold mb-4" />
            <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{s.desc}</p>
            <Link to="/services" className="text-sm text-brandGold flex items-center gap-1">
              Learn more <ArrowRight size={14} />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}