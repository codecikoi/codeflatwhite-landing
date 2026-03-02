"use client";

import { motion } from "motion/react";

const orbs = [
  {
    color: "bg-accent-blue/20",
    size: "w-[500px] h-[500px]",
    initialX: -200,
    initialY: -100,
    animateX: ["-10%", "5%", "-10%"],
    animateY: ["-5%", "10%", "-5%"],
    duration: 20,
  },
  {
    color: "bg-accent-purple/20",
    size: "w-[600px] h-[600px]",
    initialX: 300,
    initialY: 200,
    animateX: ["5%", "-8%", "5%"],
    animateY: ["8%", "-5%", "8%"],
    duration: 25,
  },
  {
    color: "bg-accent-cyan/15",
    size: "w-[400px] h-[400px]",
    initialX: 100,
    initialY: -300,
    animateX: ["-5%", "10%", "-5%"],
    animateY: ["10%", "-8%", "10%"],
    duration: 18,
  },
  {
    color: "bg-accent-pink/10",
    size: "w-[350px] h-[350px]",
    initialX: -100,
    initialY: 400,
    animateX: ["8%", "-5%", "8%"],
    animateY: ["-10%", "5%", "-10%"],
    duration: 22,
  },
];

export default function GradientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${orb.color} ${orb.size}`}
          style={{
            left: `calc(50% + ${orb.initialX}px)`,
            top: `calc(50% + ${orb.initialY}px)`,
          }}
          animate={{
            x: orb.animateX,
            y: orb.animateY,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
