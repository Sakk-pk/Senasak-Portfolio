import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "./Section";
import hospital from "@/assets/project-hospital.jpg";
import inventory from "@/assets/project-inventory.jpg";
import ecommerce from "@/assets/project-ecommerce.jpg";
import cpu from "@/assets/project-cpu.jpg";

const projects = [
  {
    title: "Hospital Management System",
    image: hospital,
    desc: "A complete platform with role-based access control, patient management and appointment scheduling.",
    tech: ["Laravel", "MySQL", "RBAC", "Blade"],
    tags: ["Patient management", "Appointments"],
  },
  {
    title: "Inventory Management System",
    image: inventory,
    desc: "Real-time inventory tracking and product management with a reactive dashboard interface.",
    tech: ["React", "Laravel", "MySQL"],
    tags: ["Inventory tracking", "Products"],
  },
  {
    title: "E-commerce Platform",
    image: ecommerce,
    desc: "Online store with product catalog, shopping cart and full order management workflow.",
    tech: ["React", "Laravel", "REST API"],
    tags: ["Catalog", "Cart", "Orders"],
  },
  {
    title: "CPU Scheduling Simulator",
    image: cpu,
    desc: "Interactive simulator visualizing FCFS, SJF, SRT and Round Robin scheduling algorithms.",
    tech: ["JavaScript", "Algorithms"],
    tags: ["FCFS", "SJF", "SRT", "Round Robin"],
  },
];

function TiltCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ rx: -py * 8, ry: px * 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setT({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
          transition: "transform 0.2s ease-out",
        }}
        className="glass group relative overflow-hidden rounded-3xl"
      >
        <div className="relative overflow-hidden">
          <img
            src={p.image}
            alt={`${p.title} screenshot`}
            width={1024}
            height={640}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, transparent 40%, rgba(5,5,5,0.9))" }}
          />
          <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-primary"
            >
              <Github size={16} />
            </a>
            <a
              href="#"
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:text-primary"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-medium text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-display text-xl font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary"
            >
              <Github size={15} /> Code
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          subtitle="A collection of applications I've designed and engineered end-to-end."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <TiltCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
