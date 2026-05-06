import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export function Container({ children, className, size = "xl" }: ContainerProps) {
  return (
    <div className={cn("w-full mx-auto px-6 md:px-10 lg:px-16", sizeMap[size], className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  containerSize = "xl",
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  containerSize?: ContainerProps["size"];
  variant?: "default" | "muted" | "gradient" | "card";
}) {
  const variantClasses = {
    default: "",
    muted: "bg-surface/30",
    gradient: "bg-gradient-to-b from-surface/50 to-transparent",
    card: "",
  };

  return (
    <section className={cn("w-full py-20 md:py-28", variantClasses[variant], className)}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

export function PageHeader({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="mt-4 text-lg text-foreground/60 max-w-8xl leading-relaxed">{description}</p>
      )}
    </div>
  );
}

export function SectionHeader({
  title,
  description,
  align = "center",
  className,
}: {
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">{title}</h2>
      {description && (
        <p className={cn("mt-4 text-lg text-foreground/60 leading-relaxed", align === "center" && "mx-auto max-w-8xl")}>
          {description}
        </p>
      )}
    </div>
  );
}

export function Grid({
  children,
  cols = 3,
  className,
}: {
  children: React.ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
}) {
  const colMap = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div className={cn("grid grid-cols-1 gap-6 lg:gap-8", colMap[cols], className)}>
      {children}
    </div>
  );
}
