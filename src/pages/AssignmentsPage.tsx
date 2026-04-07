import React from "react";
import { PenTool, Clock, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const assignments = [
  { id: "1", title: "Build a Todo App with React", course: "React Mastery", due: "2024-04-15", status: "pending" as const },
  { id: "2", title: "Data Visualization with Matplotlib", course: "Python for AI", due: "2024-04-18", status: "submitted" as const },
  { id: "3", title: "Wireframe a Mobile App", course: "UX Design", due: "2024-04-10", status: "graded" as const, grade: "A" },
];

const AssignmentsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Assignments</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Track and submit your assignments</p>
      </div>
      <div className="bg-card rounded-xl border border-border/50 divide-y divide-border/50">
        {assignments.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-4 hover:bg-secondary/30 transition-colors">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              {a.status === "graded" ? <CheckCircle2 className="h-5 w-5 text-success" /> : <PenTool className="h-5 w-5 text-primary" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{a.title}</p>
              <p className="text-xs text-muted-foreground">{a.course}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />Due {a.due}</div>
              <Badge variant="secondary" className={`text-[10px] mt-1 ${a.status === "graded" ? "bg-success/10 text-success" : a.status === "submitted" ? "bg-info/10 text-info" : "bg-warning/10 text-warning"}`}>
                {a.status === "graded" ? `Graded: ${a.grade}` : a.status}
              </Badge>
            </div>
            {a.status === "pending" && <Button size="sm" className="h-8 text-xs">Submit</Button>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssignmentsPage;
