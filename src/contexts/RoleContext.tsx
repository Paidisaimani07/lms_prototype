import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "instructor" | "student";

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole>("admin");
  const userNames: Record<UserRole, string> = {
    admin: "Admin User",
    instructor: "Dr. Sarah Miller",
    student: "Sarah Johnson",
  };

  return (
    <RoleContext.Provider value={{ role, setRole, userName: userNames[role] }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
};
