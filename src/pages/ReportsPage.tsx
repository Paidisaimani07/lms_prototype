import React from "react";
import { BarChart3, TrendingUp, Users, Target } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import EnrollmentChart from "@/components/dashboard/EnrollmentChart";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { categoryDistribution } from "@/lib/dummy-data";

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Reports & Analytics</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Platform performance overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Completion Rate" value="73%" change="+5%" icon={Target} delay={0} />
        <StatCard title="Avg. Engagement" value="4.2h" change="+12% weekly" icon={TrendingUp} delay={50} />
        <StatCard title="Active Users" value="8,934" change="+320 today" icon={Users} delay={100} />
        <StatCard title="Courses Active" value="1,256" icon={BarChart3} delay={150} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><EnrollmentChart /></div>
        <div className="bg-card rounded-xl border border-border/50 p-5 stat-card-shadow">
          <h3 className="font-semibold text-sm mb-4">Course Categories</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                  {categoryDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
