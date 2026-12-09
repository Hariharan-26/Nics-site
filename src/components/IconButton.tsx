import type { ButtonHTMLAttributes } from "react";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> & {
  /** Required: the button has no visible text. */
  label: string;
  /**
   * "filled": 48px square-ish grey button (carousel controls).
   * "outline": 44px round button with a thin line (logo pause).
   * "onDark": 40px round button with a white line, for the navy header.
   */
  variant?: "filled" | "outline" | "onDark";
};

const looks = {
  filled: "h-12 w-12 rounded-md bg-[#f1f3f8] text-ink hover:bg-tint",
  outline: "h-11 w-11 shrink-0 rounded-full border border-line",
  onDark: "h-10 w-10 rounded-full border border-white/20",
};

export default function IconButton({
  label,
  variant = "filled",
  className = "",
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={`flex cursor-pointer items-center justify-center ${looks[variant]} ${className}`.trim()}
      {...rest}
    />
  );
}
