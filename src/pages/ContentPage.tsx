import React from "react";
import { FileText, Video, Upload, File, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const contentItems = [
  { id: "1", title: "Module 1: Introduction to React", type: "Module", items: 8, icon: FolderOpen },
  { id: "2", title: "Lesson: JSX Fundamentals", type: "Lesson", items: 0, icon: FileText },
  { id: "3", title: "Video: State Management", type: "Video", items: 0, icon: Video },
  { id: "4", title: "Assignment: Build a Todo App", type: "Assignment", items: 0, icon: File },
  { id: "5", title: "Quiz: React Basics", type: "Quiz", items: 10, icon: FileText },
];

const ContentPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Content Management</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Manage modules, lessons, and assignments</p>
        </div>
        <Button size="sm" className="gap-2"><Upload className="h-4 w-4" />Upload Content</Button>
      </div>

      <div className="bg-card rounded-xl border border-border/50 divide-y divide-border/50">
        {contentItems.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-secondary/30 transition-colors">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <item.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{item.title}</p>
              {item.items > 0 && <p className="text-xs text-muted-foreground">{item.items} items</p>}
            </div>
            <Badge variant="secondary" className="text-[10px]">{item.type}</Badge>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentPage;
