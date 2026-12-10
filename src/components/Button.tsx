import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  /** "light" is white (for dark backgrounds); "dark" is the raised navy button. "outline" is the secondary button on light backgrounds. */
  variant?: "light" | "dark" | "outline";
  href?: string;
  /** For a button that scrolls within the page: the default link action is cancelled. */
  onClick?: () => void;
};

export default function Button({ children, variant = "light", href = "#/contact", onClick }: ButtonProps) {
  return (
    <a className={`cta ${variant === "dark" ? "cta-dark" : variant === "outline" ? "cta-outline" : "cta-light"}`} href={href}
      onClick={onClick ? (event) => { event.preventDefault(); onClick(); } : undefined}
    >
      <span>{children}</span>
    </a>
  );
}
