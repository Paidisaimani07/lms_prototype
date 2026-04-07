import React from "react";
import { Bell, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { notifications } from "@/lib/dummy-data";

const NotificationsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Notifications</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Send announcements and manage notifications</p>
      </div>

      <div className="bg-card rounded-xl border border-border/50 p-5 space-y-4 max-w-xl">
        <h3 className="font-semibold text-sm">Send Announcement</h3>
        <div className="space-y-2"><Label>Title</Label><Input placeholder="Announcement title" /></div>
        <div className="space-y-2"><Label>Message</Label><Textarea placeholder="Write your announcement..." rows={3} /></div>
        <Button className="gap-2"><Send className="h-4 w-4" />Send</Button>
      </div>

      <div className="bg-card rounded-xl border border-border/50 divide-y divide-border/50">
        <h3 className="font-semibold text-sm p-4">Recent Notifications</h3>
        {notifications.map((n) => (
          <div key={n.id} className={`p-4 ${!n.read ? "bg-primary/5" : ""}`}>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Bell className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
