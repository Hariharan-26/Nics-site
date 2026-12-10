import type { ReactNode } from "react";

// A labelled form control. Every field has a visible label; inputs are 48 px tall (above the 44 px tap target).
const control =
  "mt-2 w-full rounded-lg border border-line bg-white px-4 text-ink placeholder:text-muted/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent";

type Props = {
  label: string;
  name: string;
  required?: boolean;
  as?: "input" | "textarea" | "select";
  type?: string;
  autoComplete?: string;
  children?: ReactNode; // the <option>s of a select
};

export default function FormField({ label, name, required, as = "input", type = "text", autoComplete, children }: Props) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea id={id} name={name} required={required} rows={5} className={`${control} py-3`} />
      ) : as === "select" ? (
        <select id={id} name={name} required={required} className={`${control} h-12`}>
          {children}
        </select>
      ) : (
        <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} className={`${control} h-12`} />
      )}
    </div>
  );
}
