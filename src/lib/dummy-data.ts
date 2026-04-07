export const statsData = {
  totalStudents: 12847,
  totalInstructors: 342,
  totalCourses: 1256,
  activeEnrollments: 8934,
  completionRate: 73,
  revenue: 284500,
};

export const recentStudents = [
  { id: "1", name: "Sarah Johnson", email: "sarah@email.com", course: "React Mastery", progress: 78, avatar: "SJ", status: "active" as const },
  { id: "2", name: "Mike Chen", email: "mike@email.com", course: "Python for AI", progress: 45, avatar: "MC", status: "active" as const },
  { id: "3", name: "Emily Davis", email: "emily@email.com", course: "UX Design", progress: 92, avatar: "ED", status: "active" as const },
  { id: "4", name: "James Wilson", email: "james@email.com", course: "Data Science", progress: 34, avatar: "JW", status: "inactive" as const },
  { id: "5", name: "Lisa Park", email: "lisa@email.com", course: "Cloud Computing", progress: 67, avatar: "LP", status: "active" as const },
];

export const courses = [
  { id: "1", title: "React Mastery: From Zero to Hero", instructor: "Dr. Sarah Miller", students: 1240, rating: 4.8, price: 49.99, category: "Development", image: "", progress: 0, status: "published" as const, lessons: 42, duration: "24h" },
  { id: "2", title: "Python for AI & Machine Learning", instructor: "Prof. James Liu", students: 890, rating: 4.9, price: 79.99, category: "AI/ML", image: "", progress: 0, status: "published" as const, lessons: 56, duration: "38h" },
  { id: "3", title: "UX Design Fundamentals", instructor: "Anna Rodriguez", students: 650, rating: 4.7, price: 39.99, category: "Design", image: "", progress: 0, status: "published" as const, lessons: 28, duration: "16h" },
  { id: "4", title: "Cloud Computing with AWS", instructor: "David Kim", students: 780, rating: 4.6, price: 59.99, category: "Cloud", image: "", progress: 0, status: "draft" as const, lessons: 35, duration: "22h" },
  { id: "5", title: "Data Science Bootcamp", instructor: "Dr. Emily Zhang", students: 1100, rating: 4.8, price: 89.99, category: "Data", image: "", progress: 0, status: "published" as const, lessons: 64, duration: "45h" },
  { id: "6", title: "Cybersecurity Essentials", instructor: "Mark Thompson", students: 430, rating: 4.5, price: 44.99, category: "Security", image: "", progress: 0, status: "published" as const, lessons: 30, duration: "20h" },
];

export const enrollmentChartData = [
  { month: "Jan", students: 400, completions: 240 },
  { month: "Feb", students: 520, completions: 310 },
  { month: "Mar", students: 680, completions: 420 },
  { month: "Apr", students: 590, completions: 380 },
  { month: "May", students: 750, completions: 490 },
  { month: "Jun", students: 880, completions: 580 },
  { month: "Jul", students: 920, completions: 650 },
];

export const categoryDistribution = [
  { name: "Development", value: 35, fill: "hsl(var(--chart-1))" },
  { name: "AI/ML", value: 25, fill: "hsl(var(--chart-2))" },
  { name: "Design", value: 15, fill: "hsl(var(--chart-3))" },
  { name: "Cloud", value: 15, fill: "hsl(var(--chart-4))" },
  { name: "Data", value: 10, fill: "hsl(var(--chart-5))" },
];

export const notifications = [
  { id: "1", title: "New enrollment", message: "Sarah Johnson enrolled in React Mastery", time: "2 min ago", read: false },
  { id: "2", title: "Course completed", message: "Mike Chen completed Python for AI", time: "1 hour ago", read: false },
  { id: "3", title: "New review", message: "5-star review on UX Design course", time: "3 hours ago", read: true },
  { id: "4", title: "Assignment submitted", message: "Emily Davis submitted Assignment 3", time: "5 hours ago", read: true },
];

export const users = [
  { id: "1", name: "Sarah Johnson", email: "sarah@email.com", role: "Student" as const, status: "active" as const, joinDate: "2024-01-15", courses: 3 },
  { id: "2", name: "Dr. Sarah Miller", email: "miller@email.com", role: "Instructor" as const, status: "active" as const, joinDate: "2023-06-10", courses: 5 },
  { id: "3", name: "Mike Chen", email: "mike@email.com", role: "Student" as const, status: "active" as const, joinDate: "2024-02-20", courses: 2 },
  { id: "4", name: "James Wilson", email: "james@email.com", role: "Student" as const, status: "inactive" as const, joinDate: "2023-11-05", courses: 1 },
  { id: "5", name: "Prof. James Liu", email: "liu@email.com", role: "Instructor" as const, status: "active" as const, joinDate: "2023-04-18", courses: 4 },
  { id: "6", name: "Admin User", email: "admin@lms.com", role: "Admin" as const, status: "active" as const, joinDate: "2023-01-01", courses: 0 },
];

export const leaderboard = [
  { rank: 1, name: "Emily Davis", points: 9850, streak: 45, badges: 12 },
  { rank: 2, name: "Sarah Johnson", points: 8720, streak: 32, badges: 10 },
  { rank: 3, name: "Mike Chen", points: 7640, streak: 28, badges: 8 },
  { rank: 4, name: "Lisa Park", points: 6890, streak: 21, badges: 7 },
  { rank: 5, name: "James Wilson", points: 5430, streak: 15, badges: 5 },
];

export const studentCourses = [
  { ...courses[0], progress: 78 },
  { ...courses[1], progress: 45 },
  { ...courses[2], progress: 92 },
];

export const quizQuestions = [
  { id: "1", question: "What is the virtual DOM in React?", options: ["A copy of the real DOM", "A lightweight JS representation of the real DOM", "A CSS framework", "A database"], correct: 1 },
  { id: "2", question: "Which hook is used for side effects?", options: ["useState", "useEffect", "useContext", "useReducer"], correct: 1 },
  { id: "3", question: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON Extra", "JavaScript Extension"], correct: 0 },
];
