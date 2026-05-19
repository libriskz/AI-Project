"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(248,250,252,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(248,250,252,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
      <motion.div
        className="absolute left-1/2 top-[-16rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
        animate={{ scale: [1, 1.16, 1], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-14rem] right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-cyan/20 blur-3xl"
        animate={{ x: [0, -28, 0], y: [0, 18, 0], opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
