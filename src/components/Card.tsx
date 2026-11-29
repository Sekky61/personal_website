import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function ElevatedCard({ children, className, style }: CardProps) {
  return (
    <div
      style={style}
      className={cn(
        "surface-card elevation-1 rounded-card hover:elevation-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
