export default function SectionHeader({ number, label, title }) {
  return (
    <div className="mb-10 flex flex-col gap-2">
      <span className="font-mono text-sm text-cyan">
        {number}. {label}
      </span>
      <h2 className="text-3xl font-bold text-slate-primary sm:text-4xl">
        {title}
      </h2>
      <div className="mt-2 h-px w-24 bg-cyan/30" />
    </div>
  );
}
