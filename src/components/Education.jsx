"use client";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "BS Software Engineering",
    institute: "National University of Modern Languages (NUML)",
    year: "2021 - 2025",
  },
];

export default function Education() {
  return (
    <section className="py-20 px-6 md:px-20 text-center relative overflow-hidden mt-2.5" id="education">
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-contain -z-10 opacity-40"
        style={{ objectPosition: 'left' }}
      >
        <source src="/videos/purple bubbles.mp4" type="video/mp4" />
      </video>
      <h2 className="text-3xl font-bold mb-8">Education</h2>
      <div className="space-y-6">
        {educationData.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-lg hover:shadow-lg transition-shadow duration-300 text-center mx-auto"
          >
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-500">{edu.institute}</p>
            <p className="text-gray-400">{edu.year}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}