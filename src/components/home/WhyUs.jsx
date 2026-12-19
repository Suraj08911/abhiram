import { motion } from "framer-motion";
import { whyUs } from "../../data/services";
import { CheckCircle2 } from "lucide-react";

export default function WhyUs() {
  return (
    <section className="section-padding bg-white/5 border-y border-white/10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose <span className="bg-brand-gradient bg-clip-text text-transparent">Abhiram Solar?</span>
          </h2>
          <p className="text-gray-400 mb-8">
            We don't just install panels — we handle subsidy, paperwork, and after-sales so you
            save from day one.
          </p>
          <div className="space-y-4">
            {whyUs.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-3"
              >
                <CheckCircle2 className="text-brandGold shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold">{w.title}</p>
                  <p className="text-sm text-gray-400">{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 animate-glow"
        >
          <p className="text-5xl font-bold bg-brand-gradient bg-clip-text text-transparent">90%</p>
          <p className="text-gray-300 mt-2">Average bill reduction for our residential customers</p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-brandGold font-bold text-xl">500+</p><p className="text-gray-400">Installations</p></div>
            <div><p className="text-brandGold font-bold text-xl">25 Yr</p><p className="text-gray-400">Warranty</p></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}