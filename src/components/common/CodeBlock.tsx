"use client";

import { useState, useEffect } from "react";
import { Check, Copy, ChevronDown, Terminal } from "lucide-react";
import { createHighlighter, type Highlighter } from "shiki";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  terminal?: boolean;
  collapsible?: boolean;
  highlightedLines?: number[];
  className?: string;
}

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark"],
      langs: [
        "javascript",
        "typescript",
        "jsx",
        "tsx",
        "python",
        "bash",
        "sql",
        "json",
        "yaml",
        "html",
        "css",
        "rust",
        "go",
        "docker",
        "markdown",
      ],
    });
  }
  return highlighterPromise;
}

export function CodeBlock({
  code,
  language,
  filename,
  terminal,
  collapsible,
  highlightedLines = [],
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(!collapsible);
  const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null);

  useEffect(() => {
    if (terminal) return;
    getHighlighter().then((highlighter) => {
      const result = highlighter.codeToHtml(code, {
        lang: language,
        theme: "github-dark",
      });
      const innerMatch = result.match(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/);
      if (innerMatch) {
        setHighlightedHtml(innerMatch[1]);
      }
    });
  }, [code, language, terminal]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = terminal
    ? code.split("\n").map((line) => (line.startsWith("$") ? line : `$ ${line}`))
    : [];

  return (
    <div className={cn("group relative rounded-xl border border-border bg-surface-elevated overflow-hidden", className)}>
      {(filename || terminal) && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface/50">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {terminal ? (
              <>
                <Terminal className="w-4 h-4" />
                <span>Terminal</span>
              </>
            ) : (
              <span className="font-mono text-xs">{filename}</span>
            )}
          </div>
          {!terminal && (
            <button
              onClick={handleCopy}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-surface-hover"
              aria-label="Copy code"
            >
              {copied ? (
                <Check className="w-4 h-4 text-success" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          )}
        </div>
      )}

      {terminal ? (
        <div className="p-4 font-mono text-sm">
          {lines.map((line, i) => (
            <div key={i} className="text-zinc-300 leading-relaxed">
              <span className="text-success select-none mr-2">$</span>
              {line.replace(/^\$\s*/, "")}
            </div>
          ))}
        </div>
      ) : highlightedHtml ? (
        <div className={cn("overflow-auto", !expanded && collapsible && "max-h-64 overflow-hidden relative")}>
          <pre
            className="p-4 font-mono text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
          {!expanded && collapsible && (
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface-elevated to-transparent" />
          )}
        </div>
      ) : (
        <pre className="p-4 font-mono text-sm text-zinc-300 leading-relaxed overflow-auto">
          <code>{code}</code>
        </pre>
      )}

      {collapsible && !expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="w-full flex items-center justify-center gap-1 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors border-t border-border"
        >
          <ChevronDown className="w-4 h-4" />
          Show more
        </button>
      )}

      {!terminal && (
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-surface-hover"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      )}
    </div>
  );
}
