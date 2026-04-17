import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Zap, Binary } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function Origin() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0a1f0f] to-[#0A0A0A]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-2 border border-[#00FF9C]/30 rounded-full"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            <span className="text-[#00FF9C] text-sm tracking-widest">DE LA TIERRA AL FUTURO</span>
          </motion.div>

          <h2
            className="mb-6"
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
            ORIGEN BIOTECNOLÓGICO
          </h2>

          <p className="text-[#B0B0B0] text-lg max-w-3xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            Cultivado en granjas verticales con tecnología de nano-optimización,
            cada grano es potenciado para maximizar su capacidad energética.
          </p>
        </motion.div>

        {/* Transformation Timeline */}
        <div className="relative max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Leaf,
                title: "CULTIVO NATURAL",
                description: "Granos orgánicos de origen controlado",
                color: "#00FF9C",
                image: "https://images.unsplash.com/photo-1729277133095-bff46b56c29a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
              },
              {
                icon: Binary,
                title: "PROCESAMIENTO NANO",
                description: "Optimización molecular para máxima eficiencia",
                color: "#00D4FF",
                image: "https://images.unsplash.com/photo-1729277133101-54990c9c2ae7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
              },
              {
                icon: Zap,
                title: "ENERGÍA DIGITAL",
                description: "Combustible biotecnológico listo para consumo",
                color: "#8A2BE2",
                image: "https://images.unsplash.com/photo-1762657440642-e60095d29d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Connection Line */}
                {index < 2 && (
                  <motion.div
                    className="hidden md:block absolute top-20 left-full w-12 h-0.5 z-0"
                    style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                  />
                )}

                <div className="relative">
                  {/* Image */}
                  <div className="relative mb-6 aspect-square rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}40, transparent)`,
                        mixBlendMode: "overlay",
                      }}
                    />
                    <div
                      className="absolute inset-0 border-2 rounded-lg"
                      style={{ borderColor: `${step.color}60` }}
                    />
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <motion.div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}30, transparent)`,
                        border: `2px solid ${step.color}`,
                      }}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <step.icon className="w-8 h-8" style={{ color: step.color }} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3
                      className="mb-3 text-xl"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        color: step.color,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
