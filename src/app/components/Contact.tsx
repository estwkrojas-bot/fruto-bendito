import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, MessageSquare, Mail, Phone } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [terminalText, setTerminalText] = useState("");

  const terminalLines = [
    "> SISTEMA DE COMUNICACIÓN ACTIVO",
    "> CONECTANDO A FRUTO BENDITO...",
    "> CANAL SEGURO ESTABLECIDO",
    "> INGRESE SU MENSAJE:",
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0a1015] to-[#0A0A0A]" />

      {/* Matrix Effect */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-[#00FF9C] text-xs"
            style={{
              left: `${(i * 5) % 100}%`,
              fontFamily: "monospace",
            }}
            animate={{
              y: [-100, window.innerHeight + 100],
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {Math.random().toString(2).substring(2, 12)}
          </motion.div>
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
            className="inline-block mb-6 px-4 py-2 border border-[#00FF9C]/30 rounded-full"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            <span className="text-[#00FF9C] text-sm tracking-widest">CANAL DE COMUNICACIÓN</span>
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
            INTERFACE DE CONTACTO
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Terminal-Style Form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div
              className="p-6 rounded-lg border"
              style={{
                border: "1px solid rgba(0, 255, 156, 0.3)",
                background: "linear-gradient(135deg, rgba(0, 255, 156, 0.05), transparent)",
                fontFamily: "monospace",
              }}
            >
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#00FF9C]/20">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-xs text-[#00FF9C] ml-4">fruto-bendito-terminal v2077.4.17</span>
              </div>

              {/* Terminal Output */}
              <div className="space-y-2 mb-6 text-sm text-[#00FF9C]">
                {terminalLines.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.2 }}
                  >
                    {line}
                  </motion.div>
                ))}
              </div>

              {/* Input Form */}
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-[#00D4FF] mb-2">&gt; NOMBRE:</div>
                  <input
                    type="text"
                    className="w-full bg-transparent border border-[#00FF9C]/30 rounded px-4 py-3 text-[#EAEAEA] focus:outline-none focus:border-[#00FF9C] transition-colors"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                    placeholder="Ingrese su identificación"
                  />
                </div>

                <div>
                  <div className="text-xs text-[#00D4FF] mb-2">&gt; EMAIL:</div>
                  <input
                    type="email"
                    className="w-full bg-transparent border border-[#00FF9C]/30 rounded px-4 py-3 text-[#EAEAEA] focus:outline-none focus:border-[#00FF9C] transition-colors"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                    placeholder="canal@comunicacion.net"
                  />
                </div>

                <div>
                  <div className="text-xs text-[#00D4FF] mb-2">&gt; MENSAJE:</div>
                  <textarea
                    className="w-full bg-transparent border border-[#00FF9C]/30 rounded px-4 py-3 text-[#EAEAEA] focus:outline-none focus:border-[#00FF9C] transition-colors resize-none"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                    rows={5}
                    placeholder="Transmita su mensaje..."
                    value={terminalText}
                    onChange={(e) => setTerminalText(e.target.value)}
                  />
                </div>

                <motion.button
                  className="w-full py-4 rounded-lg flex items-center justify-center gap-3 transition-all"
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    border: "2px solid #00FF9C",
                    background: "rgba(0, 255, 156, 0.1)",
                    color: "#00FF9C",
                  }}
                  whileHover={{
                    background: "#00FF9C",
                    color: "#0A0A0A",
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-5 h-5" />
                  TRANSMITIR MENSAJE
                </motion.button>
              </div>

              {/* Terminal Footer */}
              <div className="mt-6 pt-4 border-t border-[#00FF9C]/20 text-xs text-[#B0B0B0] flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00FF9C] animate-pulse" />
                Sistema activo / Conexión segura
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Methods */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              {[
                {
                  icon: MessageSquare,
                  title: "WhatsApp",
                  description: "Canal directo de comunicación instantánea",
                  value: "+52 55 1234 5677",
                  color: "#00FF9C",
                },
                {
                  icon: Mail,
                  title: "Email",
                  description: "Comunicación asíncrona segura",
                  value: "contacto@fruto-bendito.2077",
                  color: "#00D4FF",
                },
                {
                  icon: Phone,
                  title: "Línea Directa",
                  description: "Atención inmediata 24/7",
                  value: "+52 55 ENERGIA (363-7442)",
                  color: "#8A2BE2",
                },
              ].map((method, index) => (
                <motion.div
                  key={method.title}
                  className="p-6 rounded-lg border transition-all hover:scale-105 cursor-pointer"
                  style={{
                    border: `1px solid ${method.color}40`,
                    background: `linear-gradient(135deg, ${method.color}10, transparent)`,
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{
                    boxShadow: `0 0 30px ${method.color}40`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${method.color}30, transparent)`,
                        border: `1px solid ${method.color}60`,
                      }}
                    >
                      <method.icon className="w-6 h-6" style={{ color: method.color }} />
                    </div>

                    <div className="flex-1">
                      <h4
                        className="text-lg mb-2"
                        style={{
                          fontFamily: "'Orbitron', sans-serif",
                          color: method.color,
                        }}
                      >
                        {method.title}
                      </h4>
                      <p className="text-sm text-[#B0B0B0] mb-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {method.description}
                      </p>
                      <p
                        className="text-sm"
                        style={{
                          fontFamily: "'Rajdhani', sans-serif",
                          color: method.color,
                        }}
                      >
                        {method.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-lg border border-[#7DF9FF]/30 bg-gradient-to-br from-[#7DF9FF]/10 to-transparent">
              <h4 className="text-lg mb-4" style={{ fontFamily: "'Orbitron', sans-serif", color: "#7DF9FF" }}>
                REDES SOCIALES
              </h4>
              <div className="flex flex-wrap gap-3">
                {["Instagram", "Twitter", "TikTok", "LinkedIn"].map((social) => (
                  <motion.button
                    key={social}
                    className="px-4 py-2 rounded-lg border text-sm transition-all"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      border: "1px solid rgba(125, 249, 255, 0.4)",
                      color: "#7DF9FF",
                    }}
                    whileHover={{
                      background: "#7DF9FF",
                      color: "#0A0A0A",
                      scale: 1.05,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
