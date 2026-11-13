import { Sparkle } from "lucide-react";

const items = ["Full Stack Engineer", "React Native", "Next.js", "Ruby on Rails", "TypeScript", "CI/CD", "Mobile & Web", "Clean Code"];

export default function MarqueeSection() {
  return (
    <div className="overflow-hidden py-6" aria-hidden="true">
      <div className="marquee -rotate-1 scale-[1.03] bg-lime py-4 text-black">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center">
              {items.map((label) => (
                <span key={`${n}-${label}`} className="flex items-center gap-6 px-6 text-xl font-bold sm:text-2xl">
                  {label}
                  <Sparkle size={22} fill="currentColor" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
