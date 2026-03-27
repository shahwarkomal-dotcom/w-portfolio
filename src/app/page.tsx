// src/app/page.tsx
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <main className="font-sans">
      <Hero />
      <About />
      <Education />
      <Projects />
      <Contact />
    </main>
  );
}