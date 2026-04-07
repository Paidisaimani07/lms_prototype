import React from "react";
import { Award, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certs = [
  { id: "1", title: "React Mastery", date: "2024-03-15", instructor: "Dr. Sarah Miller" },
  { id: "2", title: "UX Design Fundamentals", date: "2024-02-28", instructor: "Anna Rodriguez" },
];

const CertificatesPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">My Certificates</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{certs.length} certificates earned</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs.map((cert) => (
          <div key={cert.id} className="bg-card rounded-xl border border-border/50 p-6 stat-card-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-10 rounded-bl-full" />
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Award className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">{cert.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">Instructor: {cert.instructor}</p>
                <p className="text-xs text-muted-foreground mt-1">Earned on {cert.date}</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="gap-1.5 h-8 text-xs"><Download className="h-3 w-3" />Download</Button>
                  <Button size="sm" variant="ghost" className="gap-1.5 h-8 text-xs"><ExternalLink className="h-3 w-3" />Share</Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificatesPage;
