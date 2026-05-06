import { AlertCircle, AlertTriangle, XCircle, CheckCircle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CalloutProps } from "@/types";

const variantConfig = {
  info: {
    icon: AlertCircle,
    bg: "bg-info/10",
    border: "border-info/30",
    iconColor: "text-info",
    titleColor: "text-info",
  },
  warning: {
    icon: AlertTriangle,
    bg: "bg-warning/10",
    border: "border-warning/30",
    iconColor: "text-warning",
    titleColor: "text-warning",
  },
  danger: {
    icon: XCircle,
    bg: "bg-danger/10",
    border: "border-danger/30",
    iconColor: "text-danger",
    titleColor: "text-danger",
  },
  success: {
    icon: CheckCircle,
    bg: "bg-success/10",
    border: "border-success/30",
    iconColor: "text-success",
    titleColor: "text-success",
  },
  tip: {
    icon: Lightbulb,
    bg: "bg-primary/10",
    border: "border-primary/30",
    iconColor: "text-primary",
    titleColor: "text-primary",
  },
};

export function Callout({ type, title, children }: CalloutProps) {
  const config = variantConfig[type];
  const Icon = config.icon;
  const defaultTitle = {
    info: "Note",
    warning: "Warning",
    danger: "Important",
    success: "Success",
    tip: "Tip",
  }[type];

  return (
    <div className={cn("flex gap-3 p-4 rounded-lg border-l-4", config.bg, config.border)}>
      <Icon className={cn("w-5 h-5 shrink-0 mt-0.5", config.iconColor)} />
      <div className="space-y-1 min-w-0">
        <p className={cn("font-semibold text-sm", config.titleColor)}>
          {title ?? defaultTitle}
        </p>
        <div className="text-sm text-foreground/80 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
