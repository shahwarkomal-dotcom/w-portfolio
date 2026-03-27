"use client";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="py-20 px-6 md:px-20 text-center mt-2.5 relative overflow-hidden" id="contact">
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-contain -z-10 opacity-40"
        style={{ objectPosition: 'right' }}
      >
        <source src="/videos/purple bubbles.mp4" type="video/mp4" />
      </video>
      <h2 className="text-3xl font-bold mb-8">Contact</h2>
      <motion.div
        className="flex flex-col md:flex-row gap-6 justify-center text-center mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <a href="mailto:shahwarkomal@gmail.com" className="flex items-center gap-2 text-black">
          <FiMail /> Email
        </a>
        <a href="https://github.com/komal-shahwar" target="_blank" className="flex items-center gap-2 text-gray-800">
          <FiGithub /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/komal-s-b47a75348?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" className="flex items-center gap-2 text-black">
          <FiLinkedin /> LinkedIn
        </a>
      </motion.div>
    </section>
  );
}