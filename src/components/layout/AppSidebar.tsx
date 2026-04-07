import React from "react";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, BookOpen, FileText, BarChart3, Settings, Bell,
  GraduationCap, Upload, ClipboardList, MessageSquare, Trophy, Brain,
  Code, Award, Flame, BookMarked, PenTool
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { useRole } from "@/contexts/RoleContext";

const adminNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Users", url: "/users", icon: Users },
  { title: "Courses", url: "/courses", icon: BookOpen },
  { title: "Content", url: "/content", icon: FileText },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Settings", url: "/settings", icon: Settings },
];

const instructorNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "My Courses", url: "/courses", icon: BookOpen },
  { title: "Upload Content", url: "/content", icon: Upload },
  { title: "Assignments", url: "/assignments", icon: ClipboardList },
  { title: "Students", url: "/students", icon: GraduationCap },
  { title: "Analytics", url: "/reports", icon: BarChart3 },
  { title: "Forums", url: "/forums", icon: MessageSquare },
];

const studentNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Browse Courses", url: "/courses", icon: BookOpen },
  { title: "My Learning", url: "/my-learning", icon: BookMarked },
  { title: "Assignments", url: "/assignments", icon: PenTool },
  { title: "Certificates", url: "/certificates", icon: Award },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "AI Tutor", url: "/ai-tutor", icon: Brain },
  { title: "Code Lab", url: "/code-lab", icon: Code },
  { title: "Forums", url: "/forums", icon: MessageSquare },
];

const AppSidebar = () => {
  const { role } = useRole();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const navMap = { admin: adminNav, instructor: instructorNav, student: studentNav };
  const items = navMap[role];
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <div className="h-14 flex items-center px-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">LearnHub</h1>
              <p className="text-[10px] text-muted-foreground">{roleLabel} Portal</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center mx-auto">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
      </div>
      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
            {!collapsed && "Navigation"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
                      activeClassName="bg-primary/10 text-primary font-semibold"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
