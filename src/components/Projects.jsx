import { useState } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { DATA } from "../data/resume";
import { GithubIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

function ProjectImage({ src, title }) {
  const [errored, setErrored] = useState(!src);
  if (errored) {
    return (
      <div
        className="flex aspect-video w-full items-center justify-center px-6"
        style={{
          background:
            "linear-gradient(135deg, #112240 0%, #1d2d50 100%)",
        }}
      >
        <span className="text-center font-mono text-sm text-cyan md:text-base">
          {title}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={title}
      onError={() => setErrored(true)}
      className="aspect-video w-full object-cover"
      loading="lazy"
    />
  );
}

function linkIcon(type) {
  if (type === "GitHub") return <GithubIcon size={18} />;
  if (type === "Live Demo") return <Globe size={18} />;
  return <Globe size={18} />;
}

function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-cyan/10 bg-navy-secondary transition-all duration-300 hover:-translate-y-1 hover:border-cyan/30">
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden"
        aria-label={`Open ${project.title}`}
      >
        <ProjectImage src={project.image} title={project.title} />
      </a>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-primary">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-xs text-slate-secondary">
            {project.dates}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-slate-secondary">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="rounded-full bg-cyan/10 px-2.5 py-1 font-mono text-[11px] text-cyan"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-3">
          {project.links?.map((link) => (
            <a
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-secondary hover:text-cyan transition-colors"
              aria-label={`${project.title} — ${link.type}`}
            >
              {linkIcon(link.type)}
              <span className="font-mono text-xs">{link.type}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          number="03"
          label="Projects"
          title="Things I've Built"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DATA.projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
