import { motion } from "framer-motion";
import EnquiryForm from "../components/forms/EnquiryForm";
import { Mail, MapPin, Phone, MessageCircle, Clock, ShieldCheck } from "lucide-react";

export default function Contact() {
  return (
    <section className="section-padding max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-brandBlue/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-brandGold/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="grid lg:grid-cols-2 gap-12 items-start relative z-10">
        
        {/* LEFT SIDE: INFO & QUICK ACTIONS */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brandGold/10 border border-brandGold/20 text-brandGold text-sm mb-6">
            <ShieldCheck size={16} /> 100% Free Consultation
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Let's Power Your <br/>
            <span className="bg-brand-gradient bg-clip-text text-transparent">Home Together</span>
          </h1>
          <p className="text-gray-400 mb-10 text-lg">
            Fill out the form or reach out to us directly. Our solar experts are ready to help you save more.
          </p>

          {/* Quick Contact Cards */}
<div className="space-y-4 mb-10">
  
  {/* 1. Call Us Card */}
  <div className="flex items-center p-4 glass-card transition group border-l-4 border-l-brandBlue hover:bg-white/10">
    <a href="tel:+918924855988" className="bg-brandBlue/20 p-3 rounded-full mr-4 group-hover:scale-110 transition shrink-0">
      <Phone className="text-brandBlue" size={24} />
    </a>
    <div>
      <p className="text-sm text-gray-400">Call Us Directly</p>
      <a href="tel:+918924855988" className="font-semibold text-lg block hover:text-brandBlue transition">
        +91 89248 55988
      </a>
      <a href="tel:+918756991118" className="text-sm text-gray-400 hover:text-white transition block">
        +91 87569 91118 (Alt)
      </a>
    </div>
  </div>

  {/* 2. WhatsApp Card */}
  <a 
    href="https://wa.me/918924855988?text=Hi%2C%20I%20want%20to%20know%20more%20about%20solar%20installation" 
    target="_blank" 
    rel="noreferrer" 
    className="flex items-center p-4 glass-card hover:bg-white/10 transition group border-l-4 border-l-green-500"
  >
    <div className="bg-green-500/20 p-3 rounded-full mr-4 group-hover:scale-110 transition shrink-0">
      <MessageCircle className="text-green-500" size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-400">WhatsApp Us</p>
      <p className="font-semibold text-lg">Chat with an Expert</p>
    </div>
  </a>

  {/* 3. Email Card */}
  <a href="mailto:abhiramsolarvns@gmail.com" className="flex items-center p-4 glass-card hover:bg-white/10 transition group border-l-4 border-l-brandGold">
    <div className="bg-brandGold/20 p-3 rounded-full mr-4 group-hover:scale-110 transition shrink-0">
      <Mail className="text-brandGold" size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-400">Email Us</p>
      <p className="font-semibold text-lg">abhiramsolarvns@gmail.com</p>
    </div>
  </a>
</div>

{/* Office Location */}
<div className="flex items-start gap-4 text-sm text-gray-400 bg-white/5 p-6 rounded-2xl border border-white/10">
  <MapPin className="text-brandGold shrink-0 mt-1" size={20} />
  <div>
    <p className="font-semibold text-white mb-1">Head Office</p>
    <p>Sahitya Naka More, Near Union Bank,<br/>Ramnagar, Varanasi, 221008</p>
    <p className="flex items-center gap-2 mt-3 text-xs text-brandGold">
      <Clock size={14} /> Mon-Sat: 9:00 AM - 7:00 PM
    </p>
  </div>
</div>
        </motion.div>

        {/* RIGHT SIDE: FORM */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Decorative element behind form */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-brandBlue/20 to-brandGold/20 blur-xl opacity-50 rounded-3xl" />
          <div className="relative">
            <EnquiryForm />
          </div>
        </motion.div>

      </div>
    </section>
  );
}