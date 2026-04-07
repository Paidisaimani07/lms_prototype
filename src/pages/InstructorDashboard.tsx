import React from "react";
import { Users, BookOpen, Star, DollarSign } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import EnrollmentChart from "@/components/dashboard/EnrollmentChart";
import RecentStudentsTable from "@/components/dashboard/RecentStudentsTable";

const InstructorDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Instructor Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your courses and track performance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Courses" value="5" icon={BookOpen} delay={0} />
        <StatCard title="Total Students" value="3,240" change="+120 this month" icon={Users} delay={50} />
        <StatCard title="Avg Rating" value="4.8" icon={Star} delay={100} />
        <StatCard title="Earnings" value="$12.4K" change="+18% growth" icon={DollarSign} delay={150} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><EnrollmentChart /></div>
        <RecentStudentsTable />
      </div>
    </div>
  );
};

export default InstructorDashboard;
