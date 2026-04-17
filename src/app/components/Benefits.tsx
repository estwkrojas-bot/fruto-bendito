import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Activity, Zap, Target } from "lucide-react";

const benefits = [
  {
    icon: Cpu,
    title: "Rendimiento Cognitivo",
    description: "Optimización neural para procesamiento mental máximo",
    color: "#00FF9C",
    stats: "+300% velocidad",
  },
  {
    icon: Activity,
    title: "Energía Sostenida",
    description: "Duración prolongada sin caídas energéticas",
    color: "#00D4FF",
    stats: "12h activo",
  },
  {
    icon: Zap,
    title: "Sincronización Cuerpo-IA",
    description: "Integración perfecta con implantes y mejoras biotecnológicas",
    color: "#8A2BE2",
    stats: "99.9% sync",
  },
  {
    icon: Target,
    title: "Recuperación Rápida",
    description: "Restauración celular acelerada después del esfuerzo",
    color: "#7DF9FF",
    stats: "5min recovery",
  },
];

export function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Circuit Pattern */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#00FF9C] to-transparent"
            style={{
              top: `${(i + 1) * 10}%`,
              left: 0,
              right: 0,
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: i * 0.1 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-2 border border-[#8A2BE2]/30 rounded-full"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            <span className="text-[#8A2BE2] text-sm tracking-widest">MEJORAS DEL SISTEMA</span>
          </motion.div>

          <h2
            className="mb-6"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              background: "linear-gradient(135deg, #8A2BE2 0%, #7DF9FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            BENEFICIOS ACTIVOS
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="relative h-full p-6 rounded-lg border transition-all duration-300 hover:scale-105"
                style={{
                  borderColor: `${benefit.color}40`,
                  background: `linear-gradient(135deg, ${benefit.color}05, transparent)`,
                }}
              >
                {/* Icon Container */}
                <motion.div
                  className="mb-6 relative w-20 h-20 mx-auto"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <div
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${benefit.color}30, transparent)`,
                      border: `2px solid ${benefit.color}60`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <benefit.icon className="w-10 h-10" style={{ color: benefit.color }} />
                  </div>

                  {/* Pulse Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-lg"
                    style={{ border: `2px solid ${benefit.color}` }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  />
                </motion.div>

                {/* Content */}
                <div className="text-center">
                  <h3
                    className="mb-3 text-xl"
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      color: benefit.color,
                    }}
                  >
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-[#B0B0B0] mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    {benefit.description}
                  </p>

                  <div
                    className="inline-block px-4 py-2 rounded-full text-xs"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      border: `1px solid ${benefit.color}40`,
                      background: `${benefit.color}10`,
                      color: benefit.color,
                    }}
                  >
                    {benefit.stats}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
