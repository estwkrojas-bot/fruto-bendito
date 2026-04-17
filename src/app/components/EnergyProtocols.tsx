import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Brain, Zap, Shield, Sparkles } from "lucide-react";

const protocols = [
  {
    id: 1,
    name: "Carga Neural +30",
    description: "Optimización cognitiva avanzada para máximo rendimiento mental",
    energy: 30,
    type: "neural",
    icon: Brain,
    color: "#00FF9C",
    effects: ["Concentración máxima", "Memoria mejorada", "Procesamiento rápido"],
    price: "$12.99",
  },
  {
    id: 2,
    name: "Impulso Físico +50",
    description: "Recarga energética para resistencia y fuerza prolongada",
    energy: 50,
    type: "physical",
    icon: Zap,
    color: "#00D4FF",
    effects: ["Resistencia +50%", "Energía sostenida", "Recuperación rápida"],
    price: "$15.99",
  },
  {
    id: 3,
    name: "Estabilizador Sensorial +20",
    description: "Equilibrio perfecto para sincronización cuerpo-mente",
    energy: 20,
    type: "sensory",
    icon: Shield,
    color: "#8A2BE2",
    effects: ["Equilibrio neural", "Reducción de estrés", "Claridad sensorial"],
    price: "$10.99",
  },
  {
    id: 4,
    name: "Protocolo Completo +100",
    description: "Recarga total: neural, física y sensorial integradas",
    energy: 100,
    type: "complete",
    icon: Sparkles,
    color: "#7DF9FF",
    effects: ["Optimización total", "Sincronización perfecta", "Rendimiento máximo"],
    price: "$29.99",
  },
];

export function EnergyProtocols() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="protocolos" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0f1520] to-[#0A0A0A]" />

      {/* Hexagon Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%2300FF9C' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-2 border border-[#00D4FF]/30 rounded-full"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            <span className="text-[#00D4FF] text-sm tracking-widest">SISTEMA DE RECARGA</span>
          </motion.div>

          <h2
            className="mb-6"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              background: "linear-gradient(135deg, #00D4FF 0%, #8A2BE2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            PROTOCOLOS DE ENERGÍA
          </h2>

          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            Selecciona el módulo de recarga que necesitas. Cada protocolo está optimizado para un tipo específico de energía vital.
          </p>
        </motion.div>

        {/* Protocols Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {protocols.map((protocol, index) => (
            <motion.div
              key={protocol.id}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(protocol.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Card Container */}
              <div
                className="relative h-full p-6 rounded-lg overflow-hidden transition-all duration-300"
                style={{
                  border: `1px solid ${protocol.color}40`,
                  background: hoveredId === protocol.id
                    ? `linear-gradient(135deg, ${protocol.color}20, transparent)`
                    : `linear-gradient(135deg, ${protocol.color}10, transparent)`,
                  boxShadow: hoveredId === protocol.id
                    ? `0 0 30px ${protocol.color}40`
                    : `0 0 10px ${protocol.color}20`,
                }}
              >
                {/* Scan Line Effect */}
                {hoveredId === protocol.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                    initial={{ y: "-100%" }}
                    animate={{ y: "100%" }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}

                {/* Icon */}
                <div className="relative mb-6">
                  <motion.div
                    className="w-16 h-16 rounded-lg flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${protocol.color}30, ${protocol.color}10)`,
                      border: `1px solid ${protocol.color}60`,
                    }}
                    animate={hoveredId === protocol.id ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <protocol.icon className="w-8 h-8" style={{ color: protocol.color }} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="relative space-y-4">
                  <div>
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: "1.25rem",
                        color: protocol.color,
                      }}
                    >
                      {protocol.name}
                    </h3>
                    <p className="text-sm text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      {protocol.description}
                    </p>
                  </div>

                  {/* Energy Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2 text-xs" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                      <span className="text-[#B0B0B0]">NIVEL DE ENERGÍA</span>
                      <span style={{ color: protocol.color }}>+{protocol.energy}</span>
                    </div>
                    <div className="relative h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: `${protocol.energy}%`,
                          background: `linear-gradient(90deg, ${protocol.color}, ${protocol.color}80)`,
                          boxShadow: `0 0 10px ${protocol.color}80`,
                        }}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${protocol.energy}%` } : {}}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Effects */}
                  <div className="space-y-2">
                    {protocol.effects.map((effect, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                        <div className="w-1 h-1 rounded-full" style={{ background: protocol.color }} />
                        <span className="text-[#B0B0B0]">{effect}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & Button */}
                  <div className="pt-4 border-t border-[#1a1a1a]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl" style={{ fontFamily: "'Orbitron', sans-serif", color: protocol.color }}>
                        {protocol.price}
                      </span>
                      <span className="text-xs text-[#B0B0B0]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                        POR UNIDAD
                      </span>
                    </div>

                    <motion.button
                      className="w-full py-3 rounded-lg text-sm transition-all"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        border: `1px solid ${protocol.color}`,
                        background: hoveredId === protocol.id ? protocol.color : "transparent",
                        color: hoveredId === protocol.id ? "#0A0A0A" : protocol.color,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      ACTIVAR PROTOCOLO
                    </motion.button>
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
