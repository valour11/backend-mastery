import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Resource } from "@/types";
import { cn } from "@/lib/utils";

interface ResourceCardProps extends Resource {
  className?: string;
}

export function ResourceCard({ title, description, url, category, type, icon, className }: ResourceCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex flex-col gap-3 p-5 rounded-xl border border-border bg-surface",
        "hover:bg-surface-hover hover:border-border-strong transition-all duration-200",
        "group",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
      </div>

      <p className="text-sm text-foreground/70 leading-relaxed line-clamp-2">
        {description}
      </p>

      <div className="flex items-center gap-2 mt-auto">
        <Badge variant="outline" className="text-xs border-border text-muted-foreground">
          {category}
        </Badge>
        <Badge variant="outline" className="text-xs border-border text-muted-foreground capitalize">
          {type}
        </Badge>
      </div>
    </a>
  );
}
