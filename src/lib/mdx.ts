import React from "react";

export interface MDXLesson {
  content: React.ComponentType<{ components?: Record<string, any> }>;
}

const mdxModules = import.meta.glob("@/content/phase-*/**/*.mdx", {
  eager: false,
});

export function useLessonMDX(slug: string | undefined): {
  content: React.ComponentType<{ components?: Record<string, any> }> | null;
  loading: boolean;
  error: string | null;
} {
  const [content, setContent] = React.useState<React.ComponentType<{ components?: Record<string, any> }> | null>(null);
  const [loading, setLoading] = React.useState(!!slug);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!slug) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }

    const path = `/src/content/phase-*/**/${slug}.mdx`;
    const entries = Object.keys(mdxModules).filter(key => key.endsWith(`/${slug}.mdx`));
    const loader = entries.length > 0
      ? (mdxModules[entries[0]] as () => Promise<{ default: React.ComponentType }>)
      : undefined;

    if (!loader) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    loader()
      .then((module) => {
        setContent(() => module.default);
        setLoading(false);
      })
      .catch((err: Error) => {
        setContent(null);
        setLoading(false);
        setError(`Failed to load lesson: ${err.message}`);
      });
  }, [slug]);

  return { content, loading, error };
}

export function getAllLessonSlugs(): string[] {
  return Object.keys(mdxModules).map((key) => {
    const match = key.match(/\/([^/]+)\.mdx$/);
    return match ? match[1] : "";
  }).filter(Boolean);
}
