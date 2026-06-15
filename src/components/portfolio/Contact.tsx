import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "./Section";


const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: "mailto:senasak@example.com" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const field =
    "w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60";

  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Have an opportunity or a project in mind? I'd love to hear from you."
        />

        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:col-span-2"
          >
            <h3 className="font-display text-xl font-semibold">Get in touch</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Currently available for internship opportunities and freelance
              collaborations. Reach out through any of these channels.
            </p>
            <div className="mt-7 space-y-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3 text-sm transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <s.icon size={18} className="text-primary" />
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={submit}
            className="glass space-y-4 rounded-3xl p-8 md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className={field}
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className={field}
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <input
              className={field}
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
            <textarea
              className={`${field} min-h-[140px] resize-none`}
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              type="submit"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
              style={{ background: "var(--gradient-crimson)", boxShadow: "var(--shadow-glow)" }}
            >
              <Send size={16} /> Send Message
            </button>
          </motion.form>
        </div>

        <footer className="mt-20 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            Designed & built by <span className="text-primary">Senasak</span> ·{" "}
            {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </section>
  );
}
