import React from "react";
import { Star, Users, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface CourseCardProps {
  title: string;
  instructor: string;
  students: number;
  rating: number;
  price: number;
  category: string;
  lessons: number;
  duration: string;
  progress?: number;
  status?: "published" | "draft";
  showProgress?: boolean;
  onEnroll?: () => void;
}

const CourseCard = ({ title, instructor, students, rating, price, category, lessons, duration, progress = 0, status, showProgress, onEnroll }: CourseCardProps) => {
  const colors: Record<string, string> = {
    Development: "bg-primary/10 text-primary",
    "AI/ML": "bg-accent/10 text-accent",
    Design: "bg-warning/10 text-warning",
    Cloud: "bg-info/10 text-info",
    Data: "bg-chart-4/10 text-chart-4",
    Security: "bg-destructive/10 text-destructive",
  };

  return (
    <div className="bg-card rounded-xl border border-border/50 overflow-hidden hover:border-primary/20 hover:shadow-md transition-all duration-300 group">
      <div className="h-36 gradient-primary relative flex items-center justify-center">
        <BookOpen className="h-12 w-12 text-primary-foreground/30" />
        {status && (
          <Badge className={`absolute top-3 right-3 text-[10px] ${status === "published" ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"}`}>
            {status}
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <Badge variant="secondary" className={`text-[10px] font-medium ${colors[category] || ""}`}>
          {category}
        </Badge>
        <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-xs text-muted-foreground">{instructor}</p>

        {showProgress && progress > 0 ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
        ) : (
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" />{students.toLocaleString()}</span>
            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-warning text-warning" />{rating}</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{duration}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="font-bold text-sm">${price}</span>
          <Button size="sm" className="h-8 text-xs" onClick={onEnroll}>
            {showProgress && progress > 0 ? "Continue" : "Enroll"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
