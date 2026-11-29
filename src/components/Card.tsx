import type { ReactNode } from "react";
import { cn } from "../lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function ElevatedCard({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "surface-card elevation-1 rounded-card hover:elevation-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
