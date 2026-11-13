import Reveal from "./Reveal";

export default function SectionHeading({ index, title, children, action }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        {children && <p className="mt-3 text-zinc-400">{children}</p>}
      </div>
      {action}
    </Reveal>
  );
}
