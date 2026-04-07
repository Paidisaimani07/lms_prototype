import React from "react";
import CourseCard from "@/components/dashboard/CourseCard";
import { studentCourses } from "@/lib/dummy-data";

const MyLearningPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">My Learning</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{studentCourses.length} courses in progress</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {studentCourses.map((course) => (
          <CourseCard key={course.id} {...course} showProgress />
        ))}
      </div>
    </div>
  );
};

export default MyLearningPage;
