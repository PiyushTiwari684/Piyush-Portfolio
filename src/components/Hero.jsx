import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { DATA } from "../data/resume";

function useTypewriter(words, typeSpeed = 80, deleteSpeed = 40, pause = 1500) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx];
    let t;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx((i) => (i + 1) % words.length);
    } else {
      t = setTimeout(
        () =>
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1)
          ),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, idx, deleting, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  const role = useTypewriter(DATA.roles);

  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col justify-center pt-24 pb-12"
    >
      <motion.p
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="font-mono text-sm text-cyan md:text-base"
      >
        Hi, I'm
      </motion.p>

      <motion.h1
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-3 text-5xl font-bold tracking-tight text-slate-primary sm:text-6xl md:text-7xl lg:text-8xl"
      >
        {DATA.name}.
      </motion.h1>

      <motion.h2
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-4 font-mono text-2xl text-cyan sm:text-3xl md:text-4xl"
      >
        <span>{role}</span>
        <span className="caret" aria-hidden="true" />
      </motion.h2>

      <motion.p
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-6 max-w-2xl text-base text-slate-secondary md:text-lg"
      >
        {DATA.description}
      </motion.p>

      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded bg-cyan px-6 py-3 font-mono text-sm font-semibold text-navy hover:bg-cyan-hover transition-colors"
        >
          View Projects
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href={DATA.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-cyan px-6 py-3 font-mono text-sm text-cyan hover:bg-cyan/10 transition-colors"
        >
          <Download size={16} />
          Download Resume
        </a>
      </motion.div>

      <motion.div
        custom={5}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-10 flex items-center gap-6"
      >
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-slate-secondary hover:text-cyan transition-colors"
        >
          <GithubIcon size={22} />
        </a>
        <a
          href={DATA.contact.social.LinkedIn.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-slate-secondary hover:text-cyan transition-colors"
        >
          <LinkedinIcon size={22} />
        </a>
      </motion.div>
    </section>
  );
}
