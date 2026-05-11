import { useState } from "react";
import { motion } from "framer-motion";
import { DATA } from "../data/resume";
import SectionHeader from "./SectionHeader";

function CompanyLogo({ src, name }) {
  const [errored, setErrored] = useState(!src);
  if (errored) {
    return (
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan/40 bg-navy-secondary font-mono text-base font-bold text-cyan">
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      onError={() => setErrored(true)}
      className="h-10 w-10 shrink-0 rounded-full border border-cyan/20 bg-navy-secondary object-contain p-1"
    />
  );
}

function ExperienceItem({ job, index, last }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-12"
    >
      <span
        className="absolute left-2 top-2 z-10 inline-block h-3 w-3 rounded-full bg-cyan ring-4 ring-navy md:left-3"
        aria-hidden="true"
      />
      {!last && (
        <span
          className="absolute left-[11px] top-5 bottom-[-2rem] w-px bg-cyan/30 md:left-[14px]"
          aria-hidden="true"
        />
      )}

      <div className="rounded-lg border border-cyan/10 bg-navy-secondary p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <CompanyLogo src={job.logoUrl} name={job.company} />
            <div>
              <a
                href={job.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold text-slate-primary hover:text-cyan transition-colors"
              >
                {job.company}
              </a>
              <p className="font-mono text-sm text-cyan">{job.title}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <span className="font-mono text-xs text-slate-secondary">
              {job.start} — {job.end}
            </span>
            <div className="flex flex-wrap gap-2">
              {job.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-cyan/15 bg-navy px-3 py-1 font-mono text-[11px] text-slate-secondary"
                >
                  {b}
                </span>
              ))}
              <span className="rounded-full border border-cyan/15 bg-navy px-3 py-1 font-mono text-[11px] text-slate-secondary">
                {job.location}
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-5 flex flex-col gap-3">
          {job.description.map((line, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed text-slate-secondary"
            >
              <span className="select-none text-cyan" aria-hidden="true">
                ▸
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          number="04"
          label="Experience"
          title="Work Experience"
        />

        <ol className="flex flex-col gap-8">
          {DATA.work.map((job, i) => (
            <ExperienceItem
              key={job.company}
              job={job}
              index={i}
              last={i === DATA.work.length - 1}
            />
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
