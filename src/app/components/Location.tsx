import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Wifi } from "lucide-react";

export function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0d1728] to-[#0A0A0A]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Map Visualization */}
          <motion.div
            className="relative aspect-square"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden border-2 border-[#00D4FF]/30">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0d1728] to-[#0A0A0A]" />

              {/* Animated Radar Sweep */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(0, 212, 255, 0.3) 90deg, transparent 90deg)`,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Center Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  className="relative w-4 h-4 rounded-full bg-[#00FF9C]"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(0, 255, 156, 0.8)",
                      "0 0 40px rgba(0, 255, 156, 1)",
                      "0 0 20px rgba(0, 255, 156, 0.8)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border-2 border-[#00FF9C]"
                    animate={{
                      scale: [1, 3, 1],
                      opacity: [0.8, 0, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.6,
                    }}
                  />
                ))}
              </div>

              {/* Coordinates Display */}
              <div className="absolute top-4 left-4 right-4">
                <div
                  className="p-3 rounded-lg border border-[#00D4FF]/30 bg-[#0A0A0A]/80 backdrop-blur-sm"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  <div className="text-xs text-[#00D4FF] mb-1">COORDENADAS</div>
                  <div className="text-sm text-[#EAEAEA]">
                    LAT: 19.4326° N | LON: 99.1332° W
                  </div>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#00FF9C]/30 bg-[#0A0A0A]/80 backdrop-blur-sm text-xs"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#00FF9C] animate-pulse" />
                  <span className="text-[#00FF9C]">ACTIVO</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#00D4FF]/30 bg-[#0A0A0A]/80 backdrop-blur-sm text-xs"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  <Wifi className="w-3 h-3 text-[#00D4FF]" />
                  <span className="text-[#00D4FF]">ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Location Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-block mb-6 px-4 py-2 border border-[#00D4FF]/30 rounded-full"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              <span className="text-[#00D4FF] text-sm tracking-widest">ESTACIÓN AUTORIZADA</span>
            </motion.div>

            <h2
              className="mb-8"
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
              PUNTO DE RECARGA
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(0, 255, 156, 0.2), transparent)",
                    border: "1px solid rgba(0, 255, 156, 0.4)",
                  }}
                >
                  <MapPin className="w-6 h-6 text-[#00FF9C]" />
                </div>
                <div>
                  <h4 className="text-lg mb-2" style={{ fontFamily: "'Orbitron', sans-serif", color: "#00FF9C" }}>
                    Dirección
                  </h4>
                  <p className="text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    Sector 7, Distrito Tecnológico<br />
                    Ciudad de México, 2077
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(0, 212, 255, 0.2), transparent)",
                    border: "1px solid rgba(0, 212, 255, 0.4)",
                  }}
                >
                  <Clock className="w-6 h-6 text-[#00D4FF]" />
                </div>
                <div>
                  <h4 className="text-lg mb-2" style={{ fontFamily: "'Orbitron', sans-serif", color: "#00D4FF" }}>
                    Horario de Recarga
                  </h4>
                  <p className="text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    24/7/365 - Servicio continuo<br />
                    Recarga instantánea disponible
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              className="px-8 py-4 rounded-lg transition-all"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                border: "2px solid #00D4FF",
                background: "rgba(0, 212, 255, 0.1)",
                color: "#00D4FF",
              }}
              whileHover={{
                background: "#00D4FF",
                color: "#0A0A0A",
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
            >
              NAVEGAR A ESTACIÓN
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
