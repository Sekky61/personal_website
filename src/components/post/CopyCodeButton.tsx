import { useState } from "react";

export function CopyCodeButton({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        className="code-sample-copy-button min-h-6 min-w-12"
        aria-label={
          status === "copied" ? "Copied. Copy code again." : "Copy code"
        }
        onClick={copyCode}
      >
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span
        role="status"
        className={status === "failed" ? "code-copy-error" : "sr-only"}
      >
        {status === "copied" && "Code copied to clipboard."}
        {status === "failed" &&
          "Could not copy. Select the code to copy it manually."}
      </span>
    </>
  );
}
