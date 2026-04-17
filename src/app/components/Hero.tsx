import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const [energyLevel, setEnergyLevel] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEnergyLevel((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0f1f1a] to-[#0A0A0A]" />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 156, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 156, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00FF9C] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Logo Container with Holographic Effect */}
        <motion.div
          className="mb-12 relative inline-block"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="relative">
            {/* Holographic Rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border-2 border-[#00FF9C]"
                style={{
                  filter: "blur(1px)",
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}

            {/* Logo Placeholder - Usuario debe agregar su logo aquí */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              <motion.div
                className="text-8xl tracking-wider"
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  background: "linear-gradient(135deg, #00FF9C 0%, #00D4FF 50%, #8A2BE2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 20px rgba(0, 255, 156, 0.6))",
                }}
                animate={{
                  filter: [
                    "drop-shadow(0 0 20px rgba(0, 255, 156, 0.6))",
                    "drop-shadow(0 0 40px rgba(0, 212, 255, 0.8))",
                    "drop-shadow(0 0 20px rgba(0, 255, 156, 0.6))",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                FB
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="mb-6"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            background: "linear-gradient(90deg, #00FF9C 0%, #00D4FF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          RECARGA TU ENERGÍA VITAL
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-2xl mb-12 text-[#B0B0B0] max-w-3xl mx-auto"
          style={{
            fontFamily: "'Exo 2', sans-serif",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Combustible biotecnológico para la nueva humanidad
        </motion.p>

        {/* Energy Bar */}
        <motion.div
          className="max-w-md mx-auto mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="mb-3 flex justify-between items-center text-sm" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            <span className="text-[#00FF9C]">ENERGÍA DEL SISTEMA</span>
            <span className="text-[#00D4FF]">{energyLevel}%</span>
          </div>
          <div className="relative h-3 bg-[#1a1a1a] rounded-full overflow-hidden border border-[#00FF9C]/30">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: `${energyLevel}%`,
                background: "linear-gradient(90deg, #00FF9C 0%, #00D4FF 100%)",
                boxShadow: "0 0 20px rgba(0, 255, 156, 0.5)",
              }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          className="group relative px-12 py-5 overflow-hidden rounded-lg"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "1.125rem",
            letterSpacing: "0.1em",
            border: "2px solid #00FF9C",
            background: "rgba(0, 255, 156, 0.1)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            document.getElementById("protocolos")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#00FF9C] to-[#00D4FF]"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <span className="relative z-10 text-[#00FF9C] group-hover:text-[#0A0A0A] transition-colors">
            INICIAR RECARGA
          </span>
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-[#00FF9C]" />
        </motion.div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
