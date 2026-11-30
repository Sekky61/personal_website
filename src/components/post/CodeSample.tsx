import { type ReactNode, useEffect, useRef, useState } from "react";
import "lsp-code-sample/style.css";
import {
  type CodeSampleObject,
  CodeSample as LspCodeSample,
  plain,
} from "lsp-code-sample";
import { readTextContent } from "#/modules/markdown/helpers/read-text-content";
import { CopyCodeButton } from "./CopyCodeButton";

type Token = {
  type: "error" | "warning" | "info" | "highlight";
  line: number;
  message: string;
};

type CodeProps = {
  children?: ReactNode;
  language: string;
  fileName?: string;
  lineStart?: number;
  highlights?: Token[];
  output?: string;
  codeSample?: CodeSampleObject;
};

type LspCodeProps = {
  codeSample: CodeSampleObject | string;
};

function CodeSampleFrame({ codeSample }: { codeSample: CodeSampleObject }) {
  return (
    <div
      className="article-code-sample my-6"
      ref={(frame) => {
        const code = frame?.querySelector<HTMLElement>("pre.code-wrapper");
        if (code) code.tabIndex = 0;
      }}
    >
      <LspCodeSample
        codeSample={codeSample}
        copyButton={() => (
          <CopyCodeButton key={codeSample.code} code={codeSample.code} />
        )}
      />
    </div>
  );
}

export function MarkdownCode(props: CodeProps) {
  const code =
    props.codeSample ??
    plain(readTextContent(props.children), {
      ...(props.lineStart === undefined ? {} : { start_line: props.lineStart }),
      ...(props.fileName === undefined ? {} : { file_name: props.fileName }),
    });

  return <CodeSampleFrame codeSample={code} />;
}

export function LspCode({ codeSample }: LspCodeProps) {
  return typeof codeSample === "string" ? (
    <RemoteCodeSample key={codeSample} url={codeSample} />
  ) : (
    <CodeSampleFrame codeSample={codeSample} />
  );
}

function RemoteCodeSample({ url }: { url: string }) {
  const [result, setResult] = useState<CodeSampleObject | "failed" | null>(
    null,
  );
  const [attempt, setAttempt] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();

    void fetch(url, {
      signal: controller.signal,
      cache: attempt > 0 ? "reload" : "default",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ${url}`);
        }

        return response.json() as Promise<CodeSampleObject>;
      })
      .then((data) => {
        if (!controller.signal.aborted) setResult(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult("failed");
      });

    return () => controller.abort();
  }, [url, attempt]);

  function retry() {
    containerRef.current?.focus({ preventScroll: true });
    setResult(null);
    setAttempt((value) => value + 1);
  }

  const loading = result === null;
  const failed = result === "failed";

  return (
    <div ref={containerRef} tabIndex={-1} className="remote-code-sample">
      <p
        className={
          loading || failed
            ? "article-reading surface-container-high elevation-1 shape-medium my-6 p-4"
            : "sr-only"
        }
      >
        <span role="status">
          {loading
            ? "Loading code sample..."
            : failed
              ? "Code sample failed to load."
              : attempt > 0
                ? "Code sample loaded."
                : ""}
        </span>
        {failed && (
          <>
            {" "}
            <button type="button" className="link" onClick={retry}>
              Retry loading code sample
            </button>
          </>
        )}
      </p>
      {result && result !== "failed" && <CodeSampleFrame codeSample={result} />}
    </div>
  );
}
