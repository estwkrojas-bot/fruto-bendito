import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Cpu, Atom } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0d1a28] to-[#0A0A0A]" />

      {/* Animated Circuit Lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M0,100 Q400,50 800,100 T1600,100"
            stroke="#00FF9C"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 2 }}
          />
          <motion.path
            d="M0,300 Q400,250 800,300 T1600,300"
            stroke="#00D4FF"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 2, delay: 0.3 }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6 px-4 py-2 border border-[#00FF9C]/30 rounded-full"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              <span className="text-[#00FF9C] text-sm tracking-widest">PROTOCOLO FRUTO BENDITO</span>
            </motion.div>

            <h2
              className="mb-8"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "linear-gradient(135deg, #00FF9C 0%, #00D4FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ¿QUÉ ES FRUTO BENDITO?
            </h2>

            <div className="space-y-6 text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              <p className="text-lg leading-relaxed">
                En 2077, <span className="text-[#00FF9C]">Fruto Bendito</span> no es una simple cafetería.
                Es un <span className="text-[#00D4FF]">centro de recarga energética biotecnológica</span> donde
                la fusión perfecta entre naturaleza y tecnología avanzada crea el combustible vital del futuro.
              </p>

              <p className="text-lg leading-relaxed">
                El café ha evolucionado. Ya no es solo una bebida: es un{" "}
                <span className="text-[#8A2BE2]">sistema de optimización neural</span> que recarga tu energía
                física, cognitiva y sensorial en minutos.
              </p>

              <p className="text-lg leading-relaxed">
                Humanos aumentados, androides e híbridos confían en nuestros protocolos de recarga
                para mantener su <span className="text-[#7DF9FF]">rendimiento óptimo</span> en un mundo
                que nunca se detiene.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="mt-10 flex flex-wrap gap-4">
              {[
                { icon: Zap, label: "Energía Instantánea", color: "#00FF9C" },
                { icon: Cpu, label: "Optimización Neural", color: "#00D4FF" },
                { icon: Atom, label: "Bio-Tecnología", color: "#8A2BE2" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-3 px-5 py-3 rounded-lg border"
                  style={{
                    borderColor: `${item.color}40`,
                    background: `linear-gradient(135deg, ${item.color}10, transparent)`,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                >
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  <span className="text-sm" style={{ fontFamily: "'Rajdhani', sans-serif", color: item.color }}>
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Rotating Border */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #00FF9C, #00D4FF, #8A2BE2, #00FF9C)",
                  padding: "3px",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full rounded-full bg-[#0A0A0A]" />
              </motion.div>

              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="relative w-4/5 h-4/5 rounded-full overflow-hidden"
                  style={{
                    boxShadow: "0 0 60px rgba(0, 255, 156, 0.3), inset 0 0 60px rgba(0, 212, 255, 0.2)",
                  }}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1729277133101-54990c9c2ae7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                    alt="Futuristic Coffee Energy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00FF9C]/40 via-transparent to-[#00D4FF]/40 mix-blend-overlay" />
                </motion.div>
              </div>

              {/* Floating Orbs */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-16 h-16 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${["#00FF9C", "#00D4FF", "#8A2BE2"][i]}80, transparent)`,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    x: [0, Math.cos(i * 120 * Math.PI / 180) * 100, 0],
                    y: [0, Math.sin(i * 120 * Math.PI / 180) * 100, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
