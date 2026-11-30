import { isValidElement, type ReactNode } from "react";

export function readTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(readTextContent).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return readTextContent(node.props.children);
  }

  return "";
}
