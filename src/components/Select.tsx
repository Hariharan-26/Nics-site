import { useEffect, useId, useRef, useState } from "react";

// A dropdown in our own style (the browser's own list cannot be styled). Follows the "select-only combobox" pattern:
// arrow keys, Home and End move, Enter or Space picks, Escape closes, typing a letter jumps to a matching option.
// A hidden required input carries the value for the form and for the browser's "please fill in" message.
type Props = {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
};

export default function Select({ label, name, options, placeholder = "Choose an option", required }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Close when something else is clicked.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (index: number) => {
    setValue(options[index]);
    setOpen(false);
    button.current?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (event.key === "Escape") return setOpen(false);
    if (event.key === "Tab") return setOpen(false);
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(event.key)) event.preventDefault();
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) openList();
      return;
    }
    if (event.key === "ArrowDown") setActive((a) => Math.min(a + 1, last));
    else if (event.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(last);
    else if (event.key === "Enter" || event.key === " ") choose(active);
    else if (event.key.length === 1) {
      const from = options.findIndex((option, i) => i > active && option.toLowerCase().startsWith(event.key.toLowerCase()));
      const found = from >= 0 ? from : options.findIndex((option) => option.toLowerCase().startsWith(event.key.toLowerCase()));
      if (found >= 0) setActive(found);
    }
  };

  return (
    <div ref={root} className="relative">
      <label id={`${id}-label`} htmlFor={`${id}-button`} className="text-sm font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <button
        ref={button}
        id={`${id}-button`}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-button`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className="mt-2 flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 text-left focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
      >
        <span className={value ? "text-ink" : "text-muted/70"}>{value || placeholder}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`shrink-0 text-muted transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {/* Lets the browser show its "please fill in" message beside the button. */}
      <input
        name={name}
        value={value}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        onChange={() => {}}
        onFocus={() => button.current?.focus()}
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
      />
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-96 overflow-y-auto rounded-lg border border-line bg-white py-2 shadow-xl"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === value}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-2 text-[15px] ${index === active ? "bg-tint" : ""} ${option === value ? "font-medium text-accent" : "text-ink"}`}
            >
              {option}
              {option === value && (
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" className="shrink-0">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
