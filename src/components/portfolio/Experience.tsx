import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "./Section";

const experience = [
  {
    role: "Software Engineering Intern",
    org: "Software Development Team",
    period: "Internship",
    points: [
      "Frontend development using React",
      "Backend development using Laravel",
      "Database management using MySQL",
      "API integration",
      "UI/UX implementation",
      "Team collaboration",
    ],
  },
];

const education = [
  {
    role: "Bachelor's Degree in Software Engineering",
    org: "University",
    period: "Academic",
    points: [
      "Academic projects across the full stack",
      "Technical coursework: algorithms, databases, OS, web development",
      "Achievements in applied software projects",
    ],
  },
];

function Timeline({
  title,
  eyebrow,
  items,
  icon: Icon,
  id,
}: {
  title: string;
  eyebrow: string;
  items: typeof experience;
  icon: typeof Briefcase;
  id: string;
}) {
  return (
    <section id={id} className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="relative border-l border-border pl-8">
          {items.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pb-4"
            >
              <span className="absolute -left-[41px] top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground glow-crimson">
                <Icon size={14} />
              </span>
              <div className="glass rounded-3xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{item.role}</h3>
                  <span className="rounded-full bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-primary">{item.org}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <Timeline
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      items={experience}
      icon={Briefcase}
    />
  );
}

export function Education() {
  return (
    <Timeline
      id="education"
      eyebrow="Education"
      title="Academic background"
      items={education}
      icon={GraduationCap}
    />
  );
}
