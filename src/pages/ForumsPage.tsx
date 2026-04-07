import React from "react";
import { MessageSquare, ThumbsUp, Eye } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const threads = [
  { id: "1", title: "How to handle async state in React?", author: "Sarah Johnson", replies: 12, views: 234, likes: 18, category: "React", time: "2h ago" },
  { id: "2", title: "Best practices for Python ML pipelines", author: "Mike Chen", replies: 8, views: 156, likes: 24, category: "Python", time: "5h ago" },
  { id: "3", title: "UX Design portfolio tips", author: "Emily Davis", replies: 15, views: 312, likes: 32, category: "Design", time: "1d ago" },
  { id: "4", title: "AWS Lambda cold start optimization", author: "David Kim", replies: 6, views: 98, likes: 11, category: "Cloud", time: "2d ago" },
];

const ForumsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Discussion Forums</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Learn together with your peers</p>
        </div>
        <Button size="sm" className="gap-2"><MessageSquare className="h-4 w-4" />New Thread</Button>
      </div>

      <div className="bg-card rounded-xl border border-border/50 divide-y divide-border/50">
        {threads.map((t) => (
          <div key={t.id} className="p-4 hover:bg-secondary/30 transition-colors">
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8 mt-0.5">
                <AvatarFallback className="text-[10px] bg-primary/10 text-primary">{t.author.split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold hover:text-primary cursor-pointer transition-colors">{t.title}</h4>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                  <span>{t.author}</span>
                  <span>{t.time}</span>
                  <Badge variant="secondary" className="text-[10px]">{t.category}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground shrink-0">
                <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" />{t.replies}</span>
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{t.views}</span>
                <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" />{t.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForumsPage;
