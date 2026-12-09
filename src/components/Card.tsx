import type { ComponentPropsWithoutRef, ElementType } from "react";

type CardProps<T extends ElementType> = {
  /** "outline" is white with a thin border; "paper" is the soft grey panel. */
  variant?: "outline" | "paper";
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "variant">;

const looks = {
  outline: "rounded-card border border-line bg-white",
  paper: "rounded-card bg-paper",
};

export default function Card<T extends ElementType = "div">({
  variant = "outline",
  as,
  className = "",
  ...rest
}: CardProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={`${looks[variant]} ${className}`.trim()} {...rest} />;
}
