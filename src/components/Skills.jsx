import { motion } from "framer-motion";
import { DATA } from "../data/resume";
import { cn } from "../lib/utils";
import SectionHeader from "./SectionHeader";

function SkillPill({ label }) {
  return (
    <span className="shrink-0 rounded-full border border-cyan/15 bg-navy-secondary px-4 py-2 font-mono text-sm text-slate-primary transition-colors hover:border-cyan hover:text-cyan">
      {label}
    </span>
  );
}

function Marquee({ items, direction = "left", slow = false }) {
  const animationClass = slow
    ? "animate-marquee-slow"
    : direction === "right"
    ? "animate-marquee-right"
    : "animate-marquee-left";

  const doubled = [...items, ...items];

  return (
    <div className="marquee-mask relative overflow-hidden">
      <div className={cn("flex w-max gap-3", animationClass)}>
        {doubled.map((s, i) => (
          <SkillPill key={`${s}-${i}`} label={s} />
        ))}
      </div>
    </div>
  );
}

function Row({ label, items, direction, slow }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="shrink-0 md:w-32">
        <span className="font-mono text-xs uppercase tracking-wider text-slate-secondary">
          {label}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <Marquee items={items} direction={direction} slow={slow} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          number="02"
          label="Skills"
          title="Technologies I Work With"
        />

        <div className="flex flex-col gap-8">
          <Row label="Frontend" items={DATA.skills.frontend} direction="left" />
          <Row
            label="Backend & AI"
            items={DATA.skills.backendAndAI}
            direction="right"
          />
          <Row label="Tools" items={DATA.skills.tools} direction="left" slow />
        </div>
      </motion.div>
    </section>
  );
}
