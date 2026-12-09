import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  /** "light" is white (for dark backgrounds); "dark" is the raised navy secondary button. */
  variant?: "light" | "dark";
  href?: string;
};

export default function Button({ children, variant = "light", href = "#contact" }: ButtonProps) {
  return (
    <a className={`cta ${variant === "dark" ? "cta-dark" : "cta-light"}`} href={href}>
      <span>{children}</span>
    </a>
  );
}
