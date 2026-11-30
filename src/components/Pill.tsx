import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "#/lib/utils";

export type IconProps = {
  children: ReactNode;
  Icon?: LucideIcon | null | undefined;
  variant?: "default" | "contrast";
} & Omit<ComponentPropsWithoutRef<"span">, "children">;

/**
 * The icon has a bit of extra size, it eats into the y-margins and into the left margin to be optically more pleasant
 */
export function Pill({
  children,
  Icon,
  className,
  variant = "default",
  ...rest
}: IconProps) {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex items-center text-trim gap-1 whitespace-nowrap label-medium rounded-lg px-2.5 py-1 font-semibold",
        variant === "contrast" ? "on-primary-container" : "primary-container",
        className,
      )}
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          className="size-[1.2em] -m-[0.1em] -ml-0.5 shrink-0 text-current"
          strokeWidth={2.2}
        />
      )}
      <span className="truncate">{children}</span>
    </span>
  );
}

export function Pills({
  texts,
  variant = "default",
}: {
  texts: string[];
  variant?: IconProps["variant"];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {texts.map((text) => (
        <Pill key={text} variant={variant}>
          {text}
        </Pill>
      ))}
    </div>
  );
}
