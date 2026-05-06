import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/common/Callout";
import { CodeBlock } from "@/components/common/CodeBlock";

type PropsWithChildren = {
  children?: React.ReactNode;
  className?: string;
  href?: string;
};

export function useMDXComponents(
  components: MDXComponents
): MDXComponents {
  return {
    h1: (props: PropsWithChildren) => (
      <h1 className="text-3xl md:text-4xl font-bold mt-8 mb-4" {...props} />
    ),
    h2: (props: PropsWithChildren) => (
      <h2 className="text-2xl font-bold mt-10 mb-4" {...props} />
    ),
    h3: (props: PropsWithChildren) => (
      <h3 className="text-xl font-semibold mt-8 mb-3" {...props} />
    ),
    h4: (props: PropsWithChildren) => (
      <h4 className="text-lg font-semibold mt-6 mb-2" {...props} />
    ),
    p: (props: PropsWithChildren) => (
      <p className="text-foreground/80 leading-relaxed mb-5" {...props} />
    ),
    a: (props: PropsWithChildren & { href?: string }) => (
      <a
        className="text-primary hover:text-primary-hover underline underline-offset-2 transition-colors"
        target={props.href?.startsWith("http") ? "_blank" : undefined}
        rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      />
    ),
    ul: (props: PropsWithChildren) => (
      <ul
        className="list-disc list-inside text-foreground/80 space-y-2 mb-5 pl-2"
        {...props}
      />
    ),
    ol: (props: PropsWithChildren) => (
      <ol
        className="list-decimal list-inside text-foreground/80 space-y-2 mb-5 pl-2"
        {...props}
      />
    ),
    li: (props: PropsWithChildren) => (
      <li className="leading-relaxed" {...props} />
    ),
    strong: (props: PropsWithChildren) => (
      <strong className="font-semibold text-foreground" {...props} />
    ),
    blockquote: (props: PropsWithChildren) => (
      <blockquote
        className="border-l-3 border-primary bg-primary/5 pl-4 py-2 pr-3 my-6 rounded-r-md italic text-foreground/80"
        {...props}
      />
    ),
    code: (props: PropsWithChildren & { className?: string }) => {
      const isInline = !props.className;
      if (isInline) {
        return (
          <code
            className="px-1.5 py-0.5 rounded bg-surface-elevated text-sm font-mono text-primary"
            {...props}
          />
        );
      }
      return <code {...props} />;
    },
    pre: (props: PropsWithChildren) => <pre className="mb-6" {...props} />,
    table: (props: PropsWithChildren) => (
      <div className="overflow-x-auto mb-6">
        <table className="w-full border-collapse text-sm" {...props} />
      </div>
    ),
    th: (props: PropsWithChildren) => (
      <th
        className="border border-border bg-surface-elevated px-4 py-2 text-left font-semibold text-foreground/90"
        {...props}
      />
    ),
    td: (props: PropsWithChildren) => (
      <td
        className="border border-border px-4 py-2 text-foreground/80"
        {...props}
      />
    ),
    hr: () => <hr className="my-10 border-t border-border" />,

    Callout,
    CodeBlock,
    ...components,
  };
}
