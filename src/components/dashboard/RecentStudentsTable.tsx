import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { recentStudents } from "@/lib/dummy-data";

const RecentStudentsTable = () => {
  return (
    <div className="bg-card rounded-xl border border-border/50 p-5 stat-card-shadow">
      <h3 className="font-semibold text-sm mb-4">Recent Students</h3>
      <div className="space-y-3">
        {recentStudents.map((student) => (
          <div key={student.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-[10px] bg-primary/10 text-primary font-medium">{student.avatar}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{student.name}</p>
              <p className="text-xs text-muted-foreground truncate">{student.course}</p>
            </div>
            <div className="w-20">
              <Progress value={student.progress} className="h-1.5" />
              <p className="text-[10px] text-muted-foreground text-right mt-0.5">{student.progress}%</p>
            </div>
            <Badge variant="secondary" className={`text-[10px] ${student.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
              {student.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentStudentsTable;
