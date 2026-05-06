declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const frontmatter: {
    title: string;
    description: string;
    phase: string;
    order: number;
    estimatedReadTime: number;
    difficulty: "beginner" | "intermediate" | "advanced";
    tags: string[];
    objectives?: string[];
  };

  const Component: ComponentType;
  export default Component;
}
