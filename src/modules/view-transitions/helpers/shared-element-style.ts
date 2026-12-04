import type { CSSProperties } from "react";

export function sharedElementStyle(name: string): CSSProperties & {
  "--shared-element-name": string;
} {
  return { "--shared-element-name": name };
}
