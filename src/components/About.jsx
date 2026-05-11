import { useState } from "react";
import { motion } from "framer-motion";
import { DATA } from "../data/resume";
import SectionHeader from "./SectionHeader";

function AboutPhoto() {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return (
      <div className="flex aspect-square w-full max-w-xs items-center justify-center rounded-lg border-2 border-cyan/20 bg-navy-secondary font-mono text-5xl font-bold text-cyan transition-colors hover:border-cyan/40">
        {DATA.initials}
      </div>
    );
  }
  return (
    <img
      src={DATA.avatarUrl}
      alt={DATA.name}
      onError={() => setErrored(true)}
      className="aspect-square w-full max-w-xs rounded-lg border-2 border-cyan/20 object-cover transition-colors hover:border-cyan/40"
    />
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader number="01" label="About" title="About Me" />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          <div className="md:col-span-3 flex flex-col gap-6">
            <p className="text-base leading-relaxed text-slate-secondary md:text-lg">
              {DATA.summary}
            </p>

            <div className="flex flex-wrap gap-3">
              {DATA.badges.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-navy-secondary px-4 py-2 text-sm"
                >
                  <span>{b.emoji}</span>
                  <span className="font-mono text-slate-secondary">
                    {b.label}
                  </span>
                  <span className="font-mono font-semibold text-cyan">
                    {b.value}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex justify-center md:justify-end">
            <AboutPhoto />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
