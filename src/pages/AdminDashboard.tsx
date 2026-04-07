import React from "react";
import { Users, BookOpen, GraduationCap, TrendingUp, DollarSign, Target } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import EnrollmentChart from "@/components/dashboard/EnrollmentChart";
import RecentStudentsTable from "@/components/dashboard/RecentStudentsTable";
import { statsData } from "@/lib/dummy-data";

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Welcome back! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Students" value={statsData.totalStudents.toLocaleString()} change="+12% this month" icon={GraduationCap} delay={0} />
        <StatCard title="Instructors" value={statsData.totalInstructors.toLocaleString()} change="+3 new" icon={Users} delay={50} />
        <StatCard title="Total Courses" value={statsData.totalCourses.toLocaleString()} change="+8 this week" icon={BookOpen} delay={100} />
        <StatCard title="Enrollments" value={statsData.activeEnrollments.toLocaleString()} change="+18% growth" icon={TrendingUp} delay={150} />
        <StatCard title="Completion" value={`${statsData.completionRate}%`} change="+5% vs last month" icon={Target} delay={200} />
        <StatCard title="Revenue" value={`$${(statsData.revenue / 1000).toFixed(0)}K`} change="+22% growth" icon={DollarSign} delay={250} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <EnrollmentChart />
        </div>
        <RecentStudentsTable />
      </div>
    </div>
  );
};

export default AdminDashboard;
