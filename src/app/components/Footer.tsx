import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative py-12 border-t border-[#00FF9C]/20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Scanline Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FF9C]/5 to-transparent h-1"
        animate={{ y: [0, 500] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Logo & Text */}
          <div className="text-center md:text-left">
            <motion.div
              className="text-2xl mb-2"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                background: "linear-gradient(90deg, #00FF9C 0%, #00D4FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              FRUTO BENDITO
            </motion.div>
            <div className="text-sm text-[#B0B0B0]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              Sistema activo / Fruto Bendito 2077
            </div>
          </div>

          {/* Center: System Status */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#00FF9C]/30 bg-[#00FF9C]/10">
              <div className="w-2 h-2 rounded-full bg-[#00FF9C] animate-pulse" />
              <span className="text-xs text-[#00FF9C]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                ONLINE
              </span>
            </div>
            <div className="text-xs text-[#B0B0B0]" style={{ fontFamily: "monospace" }}>
              v2077.4.17
            </div>
          </div>

          {/* Right: Copyright */}
          <div className="text-center md:text-right">
            <div className="text-sm text-[#B0B0B0]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              © 2077 Fruto Bendito Corp.
            </div>
            <div className="text-xs text-[#666]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Todos los derechos reservados
            </div>
          </div>
        </div>

        {/* Bottom Terminal Line */}
        <div className="mt-8 pt-6 border-t border-[#00FF9C]/10">
          <div className="text-xs text-[#00FF9C] text-center" style={{ fontFamily: "monospace" }}>
            &gt; ENERGÍA BIOTECNOLÓGICA PARA LA NUEVA HUMANIDAD_
          </div>
        </div>
      </div>
    </footer>
  );
}
