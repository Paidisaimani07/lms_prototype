import React from "react";
import { BookOpen, Clock, Award, Flame, Target, TrendingUp } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import CourseCard from "@/components/dashboard/CourseCard";
import { Progress } from "@/components/ui/progress";
import { studentCourses, leaderboard } from "@/lib/dummy-data";

const StudentDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">My Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Keep up the great work!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Enrolled Courses" value="3" icon={BookOpen} delay={0} />
        <StatCard title="Hours Learned" value="48" change="+5h this week" icon={Clock} delay={50} />
        <StatCard title="Certificates" value="2" icon={Award} delay={100} />
        <StatCard title="Learning Streak" value="12 days" change="Personal best!" changeType="positive" icon={Flame} delay={150} />
      </div>

      {/* Skill Progress */}
      <div className="bg-card rounded-xl border border-border/50 p-5 stat-card-shadow">
        <h3 className="font-semibold text-sm mb-4">Skill Progress</h3>
        <div className="space-y-4">
          {[
            { skill: "React", level: 78, color: "bg-primary" },
            { skill: "Python", level: 45, color: "bg-accent" },
            { skill: "UX Design", level: 92, color: "bg-warning" },
            { skill: "TypeScript", level: 60, color: "bg-info" },
          ].map((s) => (
            <div key={s.skill} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{s.skill}</span>
                <span className="text-muted-foreground">{s.level}%</span>
              </div>
              <Progress value={s.level} className="h-2" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-sm mb-3">Continue Learning</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {studentCourses.map((course) => (
            <CourseCard key={course.id} {...course} showProgress />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
