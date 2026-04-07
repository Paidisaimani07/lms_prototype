import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { recentStudents } from "@/lib/dummy-data";

const StudentsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">My Students</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Track student progress across your courses</p>
      </div>
      <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-xs font-medium text-muted-foreground p-4">Student</th>
              <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden sm:table-cell">Course</th>
              <th className="text-left text-xs font-medium text-muted-foreground p-4">Progress</th>
              <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden md:table-cell">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentStudents.map((s) => (
              <tr key={s.id} className="border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8"><AvatarFallback className="text-[10px] bg-primary/10 text-primary">{s.avatar}</AvatarFallback></Avatar>
                    <div><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-muted-foreground">{s.email}</p></div>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden sm:table-cell">{s.course}</td>
                <td className="p-4 w-32">
                  <Progress value={s.progress} className="h-1.5" />
                  <p className="text-[10px] text-muted-foreground mt-0.5">{s.progress}%</p>
                </td>
                <td className="p-4 hidden md:table-cell">
                  <Badge variant="secondary" className={`text-[10px] ${s.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{s.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentsPage;
