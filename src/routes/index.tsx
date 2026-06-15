import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import CustomCursor from "@/components/portfolio/CustomCursor";
import AnimatedBackground from "@/components/portfolio/AnimatedBackground";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import { Experience, Education } from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Senasak — Full-Stack Developer & Software Engineering Student" },
      {
        name: "description",
        content:
          "Premium developer portfolio of Senasak — building scalable web apps with React, Laravel, PHP and MySQL.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <AnimatedBackground />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(18,18,22,0.9)",
            border: "1px solid rgba(255,45,85,0.3)",
            color: "#f5f5f7",
          },
        }}
      />
    </main>
  );
}
