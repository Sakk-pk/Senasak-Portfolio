import { motion } from "framer-motion";
import { GraduationCap, Rocket, Target, Trophy } from "lucide-react";
import { SectionHeading, Counter } from "./Section";

const reveal = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="The developer behind the code"
          subtitle="A Software Engineering student passionate about building modern web applications, learning new technologies, and solving complex problems through software development."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.1 }}
          className="grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-5 md:grid-cols-3"
        >
          {/* Big intro */}
          <motion.div
            variants={reveal}
            className="glass relative overflow-hidden rounded-3xl p-8 md:col-span-2 md:row-span-2"
          >
            <Rocket className="mb-4 text-primary" />
            <h3 className="font-display text-2xl font-semibold">My technical journey</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I started with curiosity about how websites work and grew into a full-stack
              developer comfortable across the entire stack. From crafting pixel-perfect
              React interfaces to architecting Laravel APIs and designing relational MySQL
              schemas, I enjoy turning ideas into reliable, scalable products.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { n: 4, s: "+", label: "Projects built" },
                { n: 8, s: "+", label: "Technologies" },
                { n: 100, s: "%", label: "Dedication" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-secondary/60 p-4 text-center">
                  <div className="font-display text-3xl font-bold text-primary">
                    <Counter to={stat.n} suffix={stat.s} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(255,45,85,0.6), transparent)" }}
            />
          </motion.div>

          <motion.div variants={reveal} className="glass rounded-3xl p-7">
            <GraduationCap className="mb-3 text-primary" />
            <h4 className="font-display text-lg font-semibold">Education</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Bachelor's Degree in Software Engineering — focused on web development,
              algorithms, databases, and software design.
            </p>
          </motion.div>

          <motion.div variants={reveal} className="glass rounded-3xl p-7">
            <Target className="mb-3 text-primary" />
            <h4 className="font-display text-lg font-semibold">Career goals</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              To grow as a full-stack engineer, contribute to impactful products, and
              keep mastering modern, scalable architectures.
            </p>
          </motion.div>

          <motion.div
            variants={reveal}
            className="glass rounded-3xl p-7 md:col-span-3"
          >
            <Trophy className="mb-3 text-primary" />
            <h4 className="font-display text-lg font-semibold">Personal achievements</h4>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
              {[
                "Built a full Hospital Management System",
                "Implemented role-based access control",
                "Developed an OS CPU scheduling simulator",
                "Shipped end-to-end e-commerce features",
              ].map((a) => (
                <span key={a} className="rounded-full bg-secondary/60 px-4 py-1.5">
                  {a}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
