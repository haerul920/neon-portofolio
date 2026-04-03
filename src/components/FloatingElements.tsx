"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function FloatingElements() {
  const [elements, setElements] = useState<any[]>([]);

  useEffect(() => {
    setElements(
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 80 + 40,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
        symbol: [
          "</",
          "/>",
          "{ }",
          "< >",
          "[ ]",
          "( )",
          "=>",
          "==",
          "!=",
          "&&",
          "||",
          "++",
          "--",
          "...",
          "::",
        ][Math.floor(Math.random() * 15)],
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute text-cyan-400/20 will-change-transform"
          initial={{ x: `${el.x}vw`, y: `${el.y}vh`, opacity: 0 }}
          animate={{
            x: [`${el.x}vw`, `${(el.x + 20) % 100}vw`, `${el.x}vw`],
            y: [`${el.y}vh`, `${(el.y - 30) % 100}vh`, `${el.y}vh`],
            opacity: [0, 0.3, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ fontSize: `${el.size}px` }}
        >
          {el.symbol}
        </motion.div>
      ))}

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,255,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,0,255,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
