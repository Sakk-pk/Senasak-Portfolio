import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderGit2, Mail } from "lucide-react";
import MagneticButton from "./MagneticButton";
import profile from "@/assets/profile.jpg";

const roles = [
  "Software Engineering Student",
  "Full-Stack Developer",
  "React Developer",
  "Laravel Developer",
  "Problem Solver",
];

const techIcons = [
  { label: "React", className: "top-2 left-0" },
  { label: "Laravel", className: "top-1/4 -right-6" },
  { label: "PHP", className: "bottom-1/4 -left-8" },
  { label: "MySQL", className: "bottom-4 right-2" },
  { label: "JS", className: "top-1/2 -left-12" },
  { label: "Git", className: "-top-4 right-1/3" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-16 md:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"
          >
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-green-400" />
            Available for Internship Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
          >
            Hi, I'm
            <br />
            <span className="text-gradient">Senasak.</span>
          </motion.h1>

          <div className="mt-5 h-8 overflow-hidden font-mono text-lg text-primary md:text-xl">
            <motion.div
              animate={{ y: -index * 32 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
            >
              {roles.map((r) => (
                <div key={r} className="flex h-8 items-center">
                  <span className="mr-2 text-muted-foreground">&gt;</span>
                  {r}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            I build scalable web applications, modern user experiences, and digital
            solutions that create real-world impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton href="#projects">
              <FolderGit2 size={16} /> View Projects
            </MagneticButton>
            <MagneticButton href="#" variant="ghost" download>
              <Download size={16} /> Download CV
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Mail size={16} /> Contact Me
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right - portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="animate-spin-slow absolute inset-0 rounded-[2rem] opacity-60 blur-2xl"
            style={{ background: "conic-gradient(from 0deg, #ff2d55, transparent, #b8003a, transparent, #ff2d55)" }}
          />
          <div className="glass relative overflow-hidden rounded-[2rem] p-2">
            <img
              src={profile}
              alt="Portrait of Senasak, Full-Stack Developer"
              width={768}
              height={896}
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[1.6rem]"
              style={{ background: "linear-gradient(180deg, transparent 55%, rgba(5,5,5,0.7))" }}
            />
          </div>

          {techIcons.map((t, i) => (
            <motion.div
              key={t.label}
              className={`glass absolute flex h-12 w-12 items-center justify-center rounded-xl text-xs font-semibold text-primary ${t.className}`}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {t.label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="animate-float" size={22} />
      </a>
    </section>
  );
}
