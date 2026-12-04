import { Box } from "lucide-react";
import type { ReactNode } from "react";
import { ReactMark } from "../../components/ReactMark";

export const technologyIcons: Record<string, ReactNode> = {
  React: <ReactMark />,
  "T3 Code": (
    <img
      src="/icons/technologies/t3code.png"
      alt=""
      className="size-[1.2em] -ml-0.5 shrink-0"
    />
  ),
  ...Object.fromEntries(
    Object.entries({
      Java: "java",
      Zig: "zig",
      C: "c",
      "C++": "cplusplus",
      Python: "python",
      Neovim: "neovim",
      Hyprland: "hyprland",
      "Next.js": "nextjs",
      "RISC-V": "riscv",
      "TanStack Start": "tanstack",
      Convex: "convex",
      Nix: "nix",
      Bash: "bash",
      Rust: "rust",
      TypeScript: "typescript",
    }).map(([name, asset]) => [
      name,
      <span
        key={name}
        aria-hidden="true"
        className="size-[1.2em] -ml-0.5 shrink-0 bg-current"
        style={{
          mask: `url("/icons/technologies/${asset}.svg") center / contain no-repeat`,
        }}
      />,
    ]),
  ),
  "Computer graphics": (
    <Box aria-hidden="true" className="size-[1.2em] -ml-0.5 shrink-0" />
  ),
};
