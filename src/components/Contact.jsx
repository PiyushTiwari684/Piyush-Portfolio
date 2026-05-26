import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { DATA } from "../data/resume";
import SectionHeader from "./SectionHeader";

const phoneDigits = DATA.contact.phone.replace(/[^\d+]/g, "");

export default function Contact() {
  return (
    <section id="contact" className="py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center"
      >
        <div className="w-full">
          <SectionHeader number="05" label="Contact" title="Get In Touch" />
        </div>

        <p className="max-w-xl text-base leading-relaxed text-slate-secondary md:text-lg">
          I&apos;m currently open to new opportunities. Whether you have a
          project in mind, a role you think I&apos;d be a good fit for, or just
          want to talk tech — feel free to reach out. I&apos;ll get back to you.
        </p>

        <a
          href={`mailto:${DATA.contact.email}`}
          className="mt-10 inline-block rounded border border-cyan px-8 py-4 font-mono text-base text-cyan hover:bg-cyan hover:text-navy transition-colors"
        >
          Say Hello
        </a>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-secondary hover:text-cyan transition-colors"
          >
            <Mail size={16} />
            {DATA.contact.email}
          </a>
          <a
            href={`tel:${phoneDigits}`}
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-secondary hover:text-cyan transition-colors"
          >
            <Phone size={16} />
            {DATA.contact.phone}
          </a>
        </div>

        <div className="mt-8 flex items-center gap-6">
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <GithubIcon size={24} />
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <LinkedinIcon size={24} />
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            aria-label="Email"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <Mail size={24} />
          </a>
          <a
            href={`tel:${phoneDigits}`}
            aria-label="Phone"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <Phone size={24} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
