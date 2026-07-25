import { motion } from "framer-motion";

export default function FloatingBackground() {
  const circles = Array.from({ length: 12 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {circles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cyan-300/20 blur-3xl"
          style={{
            width: 80 + i * 8,
            height: 80 + i * 8,
            top: `${(i * 8) % 90}%`,
            left: `${(i * 11) % 90}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}