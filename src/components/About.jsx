"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-20 px-6 md:px-20 text-center" id="about" style={{ backgroundColor: 'rgba(77, 38, 102, 0.5)', marginTop: '10px' }}>
      <motion.h2 className="text-3xl font-bold mb-6 text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        About Me
      </motion.h2>
      <motion.p
        className="text-white text-lg max-w-3xl text-center mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        I am a passionate WordPress developer with expertise in creating responsive, fast, and user-friendly websites. Skilled in PHP, HTML, CSS, JavaScript, and WordPress themes & plugins development. I build websites that are visually appealing, functional, and optimized for performance.
      </motion.p>
    </section>
  );
}