import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/contexts/RoleContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Index from "./pages/Index";
import UsersPage from "./pages/UsersPage";
import CoursesPage from "./pages/CoursesPage";
import ContentPage from "./pages/ContentPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import NotificationsPage from "./pages/NotificationsPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import AITutorPage from "./pages/AITutorPage";
import ForumsPage from "./pages/ForumsPage";
import MyLearningPage from "./pages/MyLearningPage";
import CertificatesPage from "./pages/CertificatesPage";
import CodeLabPage from "./pages/CodeLabPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import StudentsPage from "./pages/StudentsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <RoleProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route element={<DashboardLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/content" element={<ContentPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/ai-tutor" element={<AITutorPage />} />
                <Route path="/forums" element={<ForumsPage />} />
                <Route path="/my-learning" element={<MyLearningPage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/code-lab" element={<CodeLabPage />} />
                <Route path="/assignments" element={<AssignmentsPage />} />
                <Route path="/students" element={<StudentsPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </RoleProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
