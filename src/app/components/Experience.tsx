import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const energyPoints = [
  { x: 50, y: 20, label: "NEURAL", color: "#00FF9C" },
  { x: 70, y: 40, label: "CARDIO", color: "#00D4FF" },
  { x: 50, y: 60, label: "CORE", color: "#8A2BE2" },
  { x: 30, y: 40, label: "SENSORY", color: "#7DF9FF" },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activePoint, setActivePoint] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActivePoint((prev) => (prev + 1) % energyPoints.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0a1520] to-[#0A0A0A]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual Simulation */}
          <motion.div
            className="relative aspect-square max-w-lg mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Body Silhouette */}
            <div className="relative w-full h-full">
              <svg viewBox="0 0 200 300" className="w-full h-full">
                {/* Body Outline */}
                <motion.path
                  d="M100 20 Q90 40 90 60 L90 100 L80 140 L70 180 L70 250 M100 20 Q110 40 110 60 L110 100 L120 140 L130 180 L130 250 M90 60 Q100 55 110 60 M90 100 L70 110 M110 100 L130 110 M70 250 L75 280 M130 250 L125 280 M90 100 L100 140 L110 100"
                  fill="none"
                  stroke="#00FF9C"
                  strokeWidth="2"
                  strokeOpacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 2 }}
                />

                {/* Energy Points */}
                {energyPoints.map((point, index) => (
                  <g key={index}>
                    <motion.circle
                      cx={`${point.x}%`}
                      cy={`${point.y}%`}
                      r="4"
                      fill={point.color}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: activePoint === index ? 1.5 : 1 } : {}}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.circle
                      cx={`${point.x}%`}
                      cy={`${point.y}%`}
                      r="10"
                      fill="none"
                      stroke={point.color}
                      strokeWidth="2"
                      animate={
                        activePoint === index
                          ? {
                              scale: [1, 2, 1],
                              opacity: [0.5, 0, 0.5],
                            }
                          : {}
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </g>
                ))}

                {/* Energy Flow Lines */}
                {energyPoints.map((point, index) => {
                  const nextPoint = energyPoints[(index + 1) % energyPoints.length];
                  return (
                    <motion.line
                      key={`line-${index}`}
                      x1={`${point.x}%`}
                      y1={`${point.y}%`}
                      x2={`${nextPoint.x}%`}
                      y2={`${nextPoint.y}%`}
                      stroke={activePoint === index ? point.color : "#1a1a1a"}
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      initial={{ pathLength: 0 }}
                      animate={
                        activePoint === index
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
                      transition={{ duration: 0.8 }}
                    />
                  );
                })}
              </svg>

              {/* Energy Labels */}
              {energyPoints.map((point, index) => (
                <motion.div
                  key={`label-${index}`}
                  className="absolute text-xs"
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Rajdhani', sans-serif",
                    color: activePoint === index ? point.color : "#666",
                  }}
                  animate={{
                    scale: activePoint === index ? 1.2 : 1,
                    opacity: activePoint === index ? 1 : 0.5,
                  }}
                >
                  {point.label}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="inline-block mb-6 px-4 py-2 border border-[#7DF9FF]/30 rounded-full"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              <span className="text-[#7DF9FF] text-sm tracking-widest">SIMULACIÓN DE CONSUMO</span>
            </motion.div>

            <h2
              className="mb-8"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "linear-gradient(135deg, #7DF9FF 0%, #00FF9C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              EXPERIENCIA DE RECARGA
            </h2>

            <div className="space-y-6">
              {energyPoints.map((point, index) => (
                <motion.div
                  key={point.label}
                  className="p-4 rounded-lg border transition-all duration-300"
                  style={{
                    borderColor: activePoint === index ? `${point.color}80` : `${point.color}20`,
                    background: activePoint === index ? `${point.color}10` : "transparent",
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: point.color,
                        boxShadow: activePoint === index ? `0 0 10px ${point.color}` : "none",
                      }}
                    />
                    <h4
                      className="text-lg"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        color: activePoint === index ? point.color : "#B0B0B0",
                      }}
                    >
                      {point.label}
                    </h4>
                  </div>
                  <p className="text-sm text-[#B0B0B0] pl-6" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    {index === 0 && "Activación neural instantánea para máximo enfoque"}
                    {index === 1 && "Optimización cardiovascular para resistencia prolongada"}
                    {index === 2 && "Estabilización del núcleo energético central"}
                    {index === 3 && "Sincronización sensorial para equilibrio total"}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
