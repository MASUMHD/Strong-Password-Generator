import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function UltraLogo() {
  const particles = new Array(30).fill(0);

  return (
    <div className="relative flex items-center justify-center h-40 w-40">
      {/* Logo */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/60 ring-1 ring-white/10 z-10">
        <Shield className="h-8 w-8 text-indigo-400" />
      </div>

      {/* Particles */}
      {particles.map((_, i) => {
        const angle = (i / particles.length) * 2 * Math.PI;
        const radius = 50 + Math.random() * 20;
        const delay = Math.random() * 2;

        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/60"
            style={{ left: "50%", top: "50%", marginLeft: -0.75, marginTop: -0.75 }}
            initial={{ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, opacity: 0, scale: 0.5 }}
            animate={{
              x: [
                Math.cos(angle) * radius,
                Math.cos(angle) * (radius + 5),
                Math.cos(angle) * radius,
              ],
              y: [
                Math.sin(angle) * radius,
                Math.sin(angle) * (radius + 5),
                Math.sin(angle) * radius,
              ],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{ repeat: Infinity, duration: 4 + Math.random() * 2, delay: delay, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}
