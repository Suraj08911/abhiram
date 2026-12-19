import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Calculator", path: "/calculator" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const location = useLocation();

  // Mobile menu band karne ke liye
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Logo 4 second baad automatic band karne ke liye
  useEffect(() => {
    if (showLogo) {
      const timer = setTimeout(() => setShowLogo(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showLogo]);

  return (
    <>
      <nav className={`sticky top-0 z-50 border-b shadow-lg backdrop-blur-md transition-colors duration-300 ${
        dark ? "bg-[#0a0e27]/90 border-white/10" : "bg-white/90 border-gray-200"
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
          
          {/* LOGO SECTION */}
          <div className="flex items-center gap-2 group">
            {/* Logo par click karne se popup khulega */}
            <img 
              src="/logo.png" 
              alt="Abhiram Solar Logo" 
              onClick={() => setShowLogo(true)}
              className="h-10 sm:h-12 w-auto object-contain cursor-pointer group-hover:scale-105 transition duration-300" 
            />
            <Link to="/">
              <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-amber-500 hidden sm:block`}>
                Abhiram Solar
              </span>
            </Link>
          </div>

          {/* DESKTOP MENU */}
          <ul className={`hidden lg:flex items-center gap-8 text-sm font-medium transition-colors ${dark ? "text-gray-300" : "text-gray-600"}`}>
            {links.map((l) => (
              <li key={l.path}>
                <Link 
                  to={l.path} 
                  className={`hover:text-amber-500 transition ${
                    location.pathname === l.path ? "text-amber-500 font-bold" : ""
                  }`}
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* THEME TOGGLE BUTTON */}
            <button 
              onClick={() => setDark(!dark)} 
              className={`p-2 rounded-full transition ${dark ? "hover:bg-white/10 text-gray-300" : "hover:bg-gray-200 text-gray-800"}`}
              aria-label="Toggle Theme"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {/* CALL NOW BUTTON */}
            <a 
              href="tel:+918924855988" 
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition shadow-[0_0_15px_rgba(245,158,11,0.2)]"
            >
              <Phone size={16} /> Call Now
            </a>

            {/* MOBILE MENU TOGGLE */}
            <button 
              onClick={() => setOpen(!open)} 
              className={`lg:hidden p-2 ${dark ? "text-gray-300 hover:text-white" : "text-gray-800 hover:text-black"}`}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[500px] border-t" : "max-h-0"
          } ${dark ? "bg-[#0a0e27] border-white/10" : "bg-white border-gray-200"}`}
        >
          <ul className="px-6 py-4 space-y-4">
            {links.map((l) => (
              <li key={l.path}>
                <Link 
                  to={l.path} 
                  className={`block text-base font-medium transition ${
                    location.pathname === l.path ? "text-amber-500 font-bold" : (dark ? "text-gray-300 hover:text-amber-400" : "text-gray-700 hover:text-amber-500")
                  }`}
                >
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <a 
                href="tel:+918924855988" 
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 text-white font-semibold px-5 py-3 rounded-full justify-center mt-2"
              >
                <Phone size={18} /> Call Now
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* LOGO MODAL (Zooom Effect) */}
      <AnimatePresence>
        {showLogo && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setShowLogo(false)} // Clicking outside closes it
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.img 
              initial={{ scale: 0.5, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              src="/logo.png" 
              alt="Abhiram Solar Large Logo" 
              className="max-w-[90vw] max-h-[90vh] object-contain drop-shadow-2xl"
            />
            <p className="absolute bottom-10 text-white/50 text-sm animate-pulse">
              Click anywhere to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}