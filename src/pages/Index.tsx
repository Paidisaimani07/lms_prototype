import React from "react";
import { useRole } from "@/contexts/RoleContext";
import AdminDashboard from "@/pages/AdminDashboard";
import InstructorDashboard from "@/pages/InstructorDashboard";
import StudentDashboard from "@/pages/StudentDashboard";

const Index = () => {
  const { role } = useRole();

  if (role === "instructor") return <InstructorDashboard />;
  if (role === "student") return <StudentDashboard />;
  return <AdminDashboard />;
};

export default Index;
