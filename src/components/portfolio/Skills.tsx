import { motion } from "framer-motion";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { SectionHeading } from "./Section";

const groups = [
  {
    icon: Code2,
    title: "Frontend",
    skills: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  { icon: Server, title: "Backend", skills: ["Laravel", "PHP", "REST APIs"] },
  { icon: Database, title: "Database", skills: ["MySQL"] },
  { icon: Wrench, title: "Tools", skills: ["Git", "GitHub", "Postman", "VS Code"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools of the trade"
          subtitle="A focused stack I use to design, build and ship complete web applications."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass group rounded-3xl p-6"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <g.icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
