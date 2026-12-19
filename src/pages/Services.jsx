import { services } from "../data/services";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <section className="section-padding max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Our <span className="bg-brand-gradient bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-gray-400 mt-3">End-to-end solar solutions for every need.</p>
      </div>

      <div className="space-y-6">
        {services.map((s) => (
          <div key={s.title} className="glass-card p-6 flex flex-col sm:flex-row gap-6 items-start">
            <s.icon className="text-brandGold shrink-0" size={40} />
            <div className="flex-1">
              <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
              <p className="text-sm text-gray-400 mb-3">{s.desc}</p>
              <p className="text-xs text-gray-500">On-grid · Off-grid · Hybrid systems available</p>
            </div>
            <Link to="/contact" className="btn-gradient text-sm py-2 px-5 flex items-center gap-1">
              Enquire <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}