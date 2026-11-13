'use client'

import { useTranslation } from "react-i18next";

export default function FilterTabs({ options, active, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          role="tab"
          aria-selected={active === c}
          onClick={() => onChange(c)}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
            active === c
              ? "border-lime bg-lime text-black"
              : "border-line text-zinc-400 hover:border-accent/60 hover:text-white"
          }`}
        >
          {t(`filters.${c}`, { defaultValue: c })}
        </button>
      ))}
    </div>
  );
}
