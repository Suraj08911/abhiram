import { useState } from "react";
import { posts } from "../data/blog";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock, User, BookOpen, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function Blog() {
  // Sabse pehle post ko featured banayenge
  const featuredPost = posts[0];
  const restPosts = posts.slice(1);

  // --- NEWSLETTER LOGIC ---
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    
    try {
      const res = await fetch("http://localhost:5000/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message || "You are already subscribed!");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Server is down. Try again later.");
    }

    setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 5000);
  };

  return (
    <section className="section-padding max-w-7xl mx-auto min-h-screen relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brandBlue/10 blur-[120px] rounded-full pointer-events-none" />

      {/* HEADER */}
      <div className="text-center mb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brandGold/10 border border-brandGold/20 text-brandGold text-sm mb-4"
        >
          <BookOpen size={16} /> Our Blog
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Solar <span className="bg-brand-gradient bg-clip-text text-transparent">Knowledge Center</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Expert tips, government policy updates, and guides to help you make the smart switch to solar energy.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 relative z-10">
        
        {/* LEFT SIDE: FEATURED POST */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="glass-card group overflow-hidden rounded-3xl h-full flex flex-col hover:border-brandGold/30 transition">
            <div className="relative h-72 sm:h-96 overflow-hidden">
              <img 
                src={featuredPost.img} 
                alt={featuredPost.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
              />
              {/* Overlay only at bottom for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-6 left-6 bg-brand-gradient text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                Featured Article
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col justify-between -mt-16 relative z-10 bg-white dark:bg-[#0a0e27] rounded-t-3xl mx-2 mb-2">
              <div>
                <div className="flex items-center gap-4 text-xs mb-4">
                  <span className="bg-brandBlue/10 text-brandBlue dark:text-blue-400 dark:bg-brandBlue/20 px-2 py-1 rounded-md font-semibold">{featuredPost.category}</span>
                  <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400"><Calendar size={12} /> {featuredPost.date}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-brandGold transition">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-gray-200 dark:border-white/10 pt-4 mt-4">
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex items-center gap-1"><User size={14} /> {featuredPost.author}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {featuredPost.readTime}</span>
                </div>
                <button className="text-brandGold flex items-center gap-1 font-semibold hover:gap-2 transition-all">
                  Read Article <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: OTHER POSTS LIST */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {restPosts.map((p, i) => (
            <div key={p.id} className="glass-card p-4 sm:p-5 group flex gap-5 items-center hover:bg-gray-50 dark:hover:bg-white/10 transition cursor-pointer relative overflow-hidden">
              {/* Image Thumbnail */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl overflow-hidden relative">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <span className="text-[10px] font-bold text-brandGold uppercase tracking-wider mb-1 block">
                  {p.category}
                </span>
                <h3 className="font-semibold text-base sm:text-lg leading-tight mb-2 text-gray-900 dark:text-white group-hover:text-brandGold transition line-clamp-2">
                  {p.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {p.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {p.readTime}</span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Sidebar CTA / Newsletter - CONNECTED TO BACKEND */}
          <div className="glass-card p-6 border border-brandGold/20 relative overflow-hidden mt-auto">
            <div className="absolute top-0 right-0 w-20 h-20 bg-brandGold/20 blur-xl rounded-full pointer-events-none" />
            <h4 className="font-bold mb-2 text-gray-900 dark:text-white">Subscribe to our Newsletter</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">Get the latest solar news, schemes and offers directly in your inbox.</p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white dark:bg-white/10 border border-gray-300 dark:border-none rounded-l-lg px-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-brandGold text-gray-900 dark:text-white" 
                />
                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="bg-gradient-to-r from-blue-600 to-brandGold px-4 rounded-r-lg font-semibold text-sm text-white hover:opacity-90 disabled:opacity-70 flex items-center justify-center min-w-[70px]"
                >
                  {status === "loading" ? <Loader2 className="animate-spin" size={16} /> : "Join"}
                </button>
              </div>
              
              {/* Response Messages */}
              {status === "success" && (
                <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1 bg-green-50 dark:bg-green-500/10 p-2 rounded">
                  <CheckCircle2 size={14} /> {message}
                </div>
              )}
              {status === "error" && (
                <div className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1 mt-1 bg-red-50 dark:bg-red-500/10 p-2 rounded">
                  <AlertCircle size={14} /> {message}
                </div>
              )}
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}