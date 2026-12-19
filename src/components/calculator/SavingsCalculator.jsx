import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, IndianRupee, Sun, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const RATE_PER_UNIT = 8;       // ₹ per kWh
const SUN_HOURS = 4.5;         // avg units per kW per day
const COST_PER_KW = 55000;     // approx installed cost per kW

function subsidyFor(kw) {
  if (kw <= 0) return 0;
  if (kw <= 3) return kw * 18000;
  if (kw <= 10) return 54000 + (kw - 3) * 9000;
  return 78000; // capped for >10kW (residential scheme cap)
}

export default function SavingsCalculator() {
  const [bill, setBill] = useState(3000);
  const [roof, setRoof] = useState(500);

  const monthlyUnits = bill / RATE_PER_UNIT;
  const requiredKwByBill = monthlyUnits / (SUN_HOURS * 30);
  const maxKwByRoof = roof / 100; // ~100 sqft per kW
  const kw = Math.max(0, Math.min(requiredKwByBill, maxKwByRoof));

  const systemCost = kw * COST_PER_KW;
  const subsidy = subsidyFor(kw);
  const netCost = Math.max(0, systemCost - subsidy);
  const monthlySavings = Math.min(bill * 0.9, kw * SUN_HOURS * 30 * RATE_PER_UNIT);
  const annualSavings = monthlySavings * 12;
  const payback = annualSavings > 0 ? netCost / annualSavings : 0;

  const fmt = (n) => Math.round(n).toLocaleString("en-IN");

  return (
    <section className="section-padding max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Solar <span className="bg-brand-gradient bg-clip-text text-transparent">Savings Calculator</span>
        </h1>
        <p className="text-gray-400 mt-3">Enter your bill and roof area — see your savings instantly.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* INPUTS */}
        <div className="glass-card p-6 space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-300 mb-2">
              <IndianRupee size={16} /> Monthly Electricity Bill (₹)
            </label>
            <input
              type="range" min="500" max="50000" step="500" value={bill}
              onChange={(e) => setBill(+e.target.value)}
              className="w-full accent-brandGold"
            />
            <p className="text-2xl font-bold mt-2">₹{fmt(bill)}</p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-300 mb-2">
              <Sun size={16} /> Available Roof Area (sq ft)
            </label>
            <input
              type="range" min="100" max="3000" step="50" value={roof}
              onChange={(e) => setRoof(+e.target.value)}
              className="w-full accent-brandGold"
            />
            <p className="text-2xl font-bold mt-2">{roof} sq ft</p>
          </div>
        </div>

        {/* RESULTS */}
        <motion.div
          key={kw}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-gray-400">Recommended System</span>
            <span className="text-xl font-bold text-brandGold">{kw.toFixed(1)} kW</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">System Cost</span>
            <span className="font-semibold">₹{fmt(systemCost)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Govt. Subsidy</span>
            <span className="font-semibold text-green-400">− ₹{fmt(subsidy)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-gray-400">Your Net Cost</span>
            <span className="text-xl font-bold">₹{fmt(netCost)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center gap-1"><Zap size={14} /> Monthly Savings</span>
            <span className="font-semibold text-green-400">₹{fmt(monthlySavings)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center gap-1"><TrendingUp size={14} /> Payback Period</span>
            <span className="font-semibold">{payback.toFixed(1)} years</span>
          </div>

          <Link to="/contact" className="btn-gradient block text-center mt-4">
            Book Free Site Visit
          </Link>
        </motion.div>
      </div>
    </section>
  );
}