import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Calculator from "./pages/Calculator";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Testimonials from "./pages/Testimonials"; // <-- Yeh check karein

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) {
      document.body.style.backgroundColor = "#0a0e27";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.backgroundColor = "#f3f4f6";
      document.body.style.color = "#111827";
    }
  }, [dark]);

  return (
    <div className={`min-h-screen ${dark ? "dark" : "light"}`}>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar dark={dark} setDark={setDark} />
        
        <main className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            {/* Testimonials Route */}
            <Route path="/testimonials" element={<Testimonials />} /> 
          </Routes>
        </main>

        <Footer />
        <FloatingButtons />
      </BrowserRouter>
    </div>
  );
}