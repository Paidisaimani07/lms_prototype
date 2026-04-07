import React from "react";
import { Trophy, Medal, Flame, Award } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { leaderboard } from "@/lib/dummy-data";

const LeaderboardPage = () => {
  const rankIcons = [Trophy, Medal, Award];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Leaderboard</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Top learners this month</p>
      </div>

      <div className="bg-card rounded-xl border border-border/50 overflow-hidden stat-card-shadow">
        {leaderboard.map((entry, i) => {
          const Icon = rankIcons[i] || Award;
          return (
            <div key={entry.rank} className={`flex items-center gap-4 p-4 border-b border-border/50 last:border-0 ${i < 3 ? "bg-primary/5" : ""}`}>
              <div className="w-8 text-center">
                {i < 3 ? <Icon className={`h-5 w-5 mx-auto ${i === 0 ? "text-warning" : i === 1 ? "text-muted-foreground" : "text-chart-3"}`} /> : <span className="text-sm font-bold text-muted-foreground">{entry.rank}</span>}
              </div>
              <Avatar className="h-10 w-10">
                <AvatarFallback className="text-xs bg-primary/10 text-primary font-medium">{entry.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-semibold">{entry.name}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Flame className="h-3 w-3 text-destructive" />{entry.streak} day streak</span>
                  <span>{entry.badges} badges</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{entry.points.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">points</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LeaderboardPage;
