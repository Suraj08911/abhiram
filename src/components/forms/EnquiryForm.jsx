import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function EnquiryForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", city: "", bill: "", type: "Residential" });
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const next = () => {
    if (step === 1 && (!form.name || form.phone.length < 10)) return alert("Enter name and valid 10-digit phone");
    if (step === 2 && !form.city) return alert("Enter your city");
    setStep(step + 1);
  };

  const submit = (e) => {
    e.preventDefault();
    console.log("Lead:", form);
    setDone(true);
  };

  if (done) {
    return (
      <div className="glass-card p-8 text-center max-w-md mx-auto">
        <CheckCircle2 className="text-green-400 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-bold">Thank you, {form.name}!</h3>
        <p className="text-gray-400 mt-2">Our team will call you within 24 hours.</p>
      </div>
    );
  }

  return (
    <motion.div layout className="glass-card p-6 sm:p-8 max-w-md mx-auto">
      <div className="flex gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? "bg-brand-gradient" : "bg-white/10"}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-semibold">Step 1: Your Details</h3>
          <input value={form.name} onChange={set("name")} placeholder="Full Name"
            className="w-full bg-white/10 rounded-lg px-4 py-3 outline-none focus:ring-2 ring-brandGold" />
          <input value={form.phone} onChange={set("phone")} placeholder="Phone (10 digits)" maxLength={10}
            className="w-full bg-white/10 rounded-lg px-4 py-3 outline-none focus:ring-2 ring-brandGold" />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-semibold">Step 2: Location & Need</h3>
          <input value={form.city} onChange={set("city")} placeholder="City"
            className="w-full bg-white/10 rounded-lg px-4 py-3 outline-none focus:ring-2 ring-brandGold" />
          <select value={form.type} onChange={set("type")}
            className="w-full bg-white/10 rounded-lg px-4 py-3 outline-none">
            <option>Residential</option>
            <option>Commercial</option>
            <option>Industrial</option>
          </select>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h3 className="font-semibold">Step 3: Bill Amount</h3>
          <input value={form.bill} onChange={set("bill")} placeholder="Monthly bill (₹)" type="number"
            className="w-full bg-white/10 rounded-lg px-4 py-3 outline-none focus:ring-2 ring-brandGold" />
          <p className="text-xs text-gray-400">We'll suggest the right system size for you.</p>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} className="flex-1 border border-white/20 rounded-full py-3">
            Back
          </button>
        )}
        {step < 3 ? (
          <button onClick={next} className="btn-gradient flex-1">Next</button>
        ) : (
          <button onClick={submit} className="btn-gradient flex-1">Submit</button>
        )}
      </div>
    </motion.div>
  );
}