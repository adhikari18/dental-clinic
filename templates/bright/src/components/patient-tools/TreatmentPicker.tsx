"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronsUpDown } from "lucide-react";
import { pt } from "../patientToolsTheme";

interface Option {
  slug: string;
  name: string;
  situation: string;
}

/** A text field that filters a list of treatments as you type. */
export function TreatmentPicker({ label, options, value, onChange }: { label: string; options: Option[]; value?: Option; onChange: (slug: string) => void }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const words = (query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const matches = options.filter((o) => words.every((w) => `${o.name} ${o.situation}`.toLowerCase().includes(w)));

  const close = () => {
    setOpen(false);
    setQuery(null);
  };
  const pick = (option: Option) => {
    onChange(option.slug);
    close();
  };
  const show = () => {
    setOpen(true);
    setActive(0);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return show();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = matches.length ? (active + step + matches.length) % matches.length : 0;
      setActive(next);
      document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (matches[active]) pick(matches[active]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    }
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold text-primary">
        {label}
      </label>
      <div className="relative">
        <input
          ref={input}
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && matches[active] ? `${id}-${active}` : undefined}
          placeholder="Search treatments"
          value={query ?? value?.name ?? ""}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={(e) => e.target.select()}
          onClick={show}
          onBlur={close}
          onKeyDown={onKeyDown}
          className={`${pt.field} pr-11`}
        />
        <ChevronsUpDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" aria-hidden="true" />
      </div>
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-surface-sand bg-white p-1.5 shadow-editorial"
      >
        {matches.map((o, i) => (
          <li
            key={o.slug}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === active}
            // Keeps focus in the field, so blur doesn't close the list before the click lands.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(o)}
            onMouseMove={() => setActive(i)}
            className={`cursor-pointer rounded-lg px-3 py-2.5 ${i === active ? "bg-secondary-subtle" : ""}`}
          >
            <span className="block text-base font-semibold text-primary">{o.name}</span>
            <span className="block text-sm text-charcoal-muted">{o.situation}</span>
          </li>
        ))}
        {!matches.length && <li role="presentation" className="px-3 py-3 text-base text-charcoal-muted">No match. Try another word.</li>}
      </ul>
    </div>
  );
}
