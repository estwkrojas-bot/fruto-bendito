import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { EnergyProtocols } from "./components/EnergyProtocols";
import { Benefits } from "./components/Benefits";
import { Experience } from "./components/Experience";
import { Origin } from "./components/Origin";
import { Location } from "./components/Location";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0A0A0A] flex items-center justify-center z-50">
        <div className="text-center">
          <motion.div
            className="text-6xl mb-8"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background: "linear-gradient(90deg, #00FF9C 0%, #00D4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            FRUTO BENDITO
          </motion.div>

          <motion.div
            className="h-1 w-64 mx-auto bg-[#1a1a1a] rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #00FF9C 0%, #00D4FF 100%)",
              }}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </motion.div>

          <motion.div
            className="mt-6 text-sm text-[#00FF9C]"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            INICIALIZANDO SISTEMA...
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#0A0A0A] text-[#EAEAEA] overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed w-4 h-4 rounded-full border-2 border-[#00FF9C] pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed w-1 h-1 rounded-full bg-[#00FF9C] pointer-events-none z-50"
        animate={{
          x: mousePosition.x - 2,
          y: mousePosition.y - 2,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 50 }}
      />

      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' /%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative">
        <Hero />
        <About />
        <EnergyProtocols />
        <Benefits />
        <Experience />
        <Origin />
        <Location />
        <Contact />
        <Footer />
      </main>

      {/* Scroll to Top Button */}
      <motion.button
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full border-2 border-[#00FF9C] bg-[#0A0A0A]/80 backdrop-blur-sm flex items-center justify-center z-40"
        whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0, 255, 156, 0.5)" }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <svg
          className="w-6 h-6 text-[#00FF9C]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </div>
  );
}