import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  delay?: number;
}

const StatCard = ({ title, value, change, changeType = "positive", icon: Icon, iconColor, delay = 0 }: StatCardProps) => {
  return (
    <div
      className="bg-card rounded-xl p-5 stat-card-shadow border border-border/50 hover:border-primary/20 transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold tracking-tight animate-count-up" style={{ animationDelay: `${delay + 100}ms` }}>
            {value}
          </p>
          {change && (
            <p className={cn("text-xs font-medium", changeType === "positive" ? "text-success" : changeType === "negative" ? "text-destructive" : "text-muted-foreground")}>
              {change}
            </p>
          )}
        </div>
        <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center", iconColor || "bg-primary/10")}>
          <Icon className={cn("h-5 w-5", iconColor ? "text-primary-foreground" : "text-primary")} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
