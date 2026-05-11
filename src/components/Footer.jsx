import { DATA } from "../data/resume";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-cyan/10 bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row md:px-10">
        <p className="font-mono text-xs text-slate-secondary">
          Designed &amp; Built by Piyush Tiwari
        </p>
        <div className="flex items-center gap-4">
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-secondary hover:text-cyan transition-colors"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
