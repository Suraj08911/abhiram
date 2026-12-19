import { useState } from "react";

export default function EMICalculator() {
  const [amount, setAmount] = useState(200000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);

  const r = rate / 12 / 100;
  const n = years * 12;
  const emi = r > 0 ? (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : amount / n;
  const fmt = (x) => Math.round(x).toLocaleString("en-IN");

  return (
    <section className="section-padding max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">
          EMI <span className="bg-brand-gradient bg-clip-text text-transparent">Calculator</span>
        </h2>
        <p className="text-gray-400 mt-3">Finance your solar system with easy monthly installments.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 space-y-6">
          <div>
            <label className="text-sm text-gray-300">Loan Amount: ₹{fmt(amount)}</label>
            <input type="range" min="50000" max="1000000" step="10000" value={amount}
              onChange={(e) => setAmount(+e.target.value)} className="w-full accent-brandGold mt-2" />
          </div>
          <div>
            <label className="text-sm text-gray-300">Interest Rate: {rate}% p.a.</label>
            <input type="range" min="6" max="18" step="0.5" value={rate}
              onChange={(e) => setRate(+e.target.value)} className="w-full accent-brandGold mt-2" />
          </div>
          <div>
            <label className="text-sm text-gray-300">Tenure: {years} years</label>
            <input type="range" min="1" max="10" step="1" value={years}
              onChange={(e) => setYears(+e.target.value)} className="w-full accent-brandGold mt-2" />
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center">
          <p className="text-gray-400">Your Monthly EMI</p>
          <p className="text-4xl font-bold bg-brand-gradient bg-clip-text text-transparent mt-1">
            ₹{fmt(emi)}
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Total Payable: ₹{fmt(emi * n)} <br />
            Total Interest: ₹{fmt(emi * n - amount)}
          </p>
        </div>
      </div>
    </section>
  );
}