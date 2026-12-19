import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto rounded-3xl bg-brand-gradient p-10 sm:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Cut Your Bill by 90%?
          </h2>
          <p className="text-white/90 mt-3">
            Book a free site visit today — no obligation, no hidden charges.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-navy font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100">
              Book Free Site Visit <ArrowRight size={18} />
            </Link>
            <Link to="/calculator" className="border border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10">
              Calculate Savings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}