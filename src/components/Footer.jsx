import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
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

      const data = await res.json(); // Backend se response extract karein

      if (res.ok) {
        setStatus("success");
        setMessage(data.message); // "Thank you for subscribing!" dikhega
        setEmail("");
      } else {
        // Agar pehle se subscribed hai (400 error) ya koi aur issue hai
        setStatus("error");
        setMessage(data.message || "Something went wrong. Try again."); 
      }
    } catch (err) {
      setStatus("error");
      setMessage("Server is down. Try again later.");
    }

    // 5 second baad message clear karein
    setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 5000);
  };

  return (
    <footer className="bg-gray-50 dark:bg-[#070b1e] border-t border-gray-200 dark:border-white/10 px-4 py-12 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-gray-100 dark:to-transparent pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 relative z-10">
        
        {/* COLUMN 1: LOGO & BRAND */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="/logo.png" 
              alt="Abhiram Solar Logo" 
              className="h-12 w-auto object-contain" 
            />
            <div className="flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-none">
                Abhiram <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">Solar</span>
              </h3>
              <span className="text-[10px] text-amber-600 dark:text-amber-400/80 font-bold tracking-widest uppercase mt-1">
                Infinite Energy
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
            Empowering homes and businesses with clean, sustainable, and affordable solar energy.
          </p>
        </div>

        {/* COLUMN 2: QUICK LINKS */}
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-lg">Quick Links</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-3">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Services", path: "/services" },
              { name: "Projects", path: "/projects" },
              { name: "Calculator", path: "/calculator" },
              { name: "Contact Us", path: "/contact" }
            ].map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="hover:text-amber-600 dark:hover:text-amber-500 transition inline-block hover:translate-x-1 duration-200">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: CONTACT INFO */}
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-lg">Contact Us</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Sahitya Naka More, Near Union Bank,<br />
                Ramnagar, Varanasi, 221008
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <a href="tel:+918924855988" className="hover:text-amber-600 dark:hover:text-amber-400 transition">+91 89248 55988</a>
                <a href="tel:+918756991118" className="hover:text-amber-600 dark:hover:text-amber-400 transition">+91 87569 91118</a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-amber-600 dark:text-amber-500 shrink-0" />
              <a href="mailto:abhiramsolarvns@gmail.com" className="hover:text-amber-600 dark:hover:text-amber-400 transition">
                abhiramsolarvns@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: NEWSLETTER (BACKEND CONNECTED) */}
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-lg">Get a Free Quote</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Subscribe to get latest solar offers & scheme updates.</p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white rounded-full px-4 py-3 text-sm w-full outline-none focus:ring-2 focus:ring-amber-500 transition" 
            />
            <button 
              type="submit" 
              disabled={status === "loading"}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 text-white rounded-full text-sm font-semibold px-4 py-3 hover:opacity-90 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {status === "loading" ? <Loader2 className="animate-spin" size={18} /> : "Subscribe Now"}
            </button>
          </form>

          {/* Response Message */}
          {status === "success" && (
            <div className="mt-3 flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10 p-2 rounded-lg">
              <CheckCircle2 size={16} /> {message}
            </div>
          )}
          {status === "error" && (
            <div className="mt-3 flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 p-2 rounded-lg">
              <AlertCircle size={16} /> {message}
            </div>
          )}
        </div>

      </div>
      
      {/* BOTTOM COPYRIGHT */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-300 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500 dark:text-gray-500">
          © {currentYear} Abhiram Solar. All rights reserved.
        </p>
        <div className="flex gap-4 text-xs text-gray-500">
          <Link to="/privacy" className="hover:text-amber-600 dark:hover:text-amber-400 transition">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-amber-600 dark:hover:text-amber-500 transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}