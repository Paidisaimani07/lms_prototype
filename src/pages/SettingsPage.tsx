import React from "react";
import { Palette, CreditCard, Mail, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Settings</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Configure your LMS platform</p>
      </div>

      <Tabs defaultValue="branding">
        <TabsList>
          <TabsTrigger value="branding" className="gap-2"><Palette className="h-3.5 w-3.5" />Branding</TabsTrigger>
          <TabsTrigger value="payments" className="gap-2"><CreditCard className="h-3.5 w-3.5" />Payments</TabsTrigger>
          <TabsTrigger value="email" className="gap-2"><Mail className="h-3.5 w-3.5" />Email</TabsTrigger>
          <TabsTrigger value="security" className="gap-2"><Shield className="h-3.5 w-3.5" />Security</TabsTrigger>
        </TabsList>

        <TabsContent value="branding" className="space-y-4 mt-4">
          <div className="bg-card rounded-xl border border-border/50 p-5 space-y-4">
            <div className="space-y-2"><Label>Platform Name</Label><Input defaultValue="LearnHub" /></div>
            <div className="space-y-2"><Label>Tagline</Label><Input defaultValue="Learn without limits" /></div>
            <div className="flex items-center justify-between">
              <div><Label>Dark Mode Default</Label><p className="text-xs text-muted-foreground">Set dark mode as default for users</p></div>
              <Switch />
            </div>
            <Button>Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="space-y-4 mt-4">
          <div className="bg-card rounded-xl border border-border/50 p-5 space-y-4">
            <div className="space-y-2"><Label>Stripe API Key</Label><Input placeholder="sk_live_..." type="password" /></div>
            <div className="flex items-center justify-between">
              <div><Label>Enable Payments</Label><p className="text-xs text-muted-foreground">Accept payments for courses</p></div>
              <Switch defaultChecked />
            </div>
            <Button>Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="email" className="space-y-4 mt-4">
          <div className="bg-card rounded-xl border border-border/50 p-5 space-y-4">
            <div className="space-y-2"><Label>SMTP Host</Label><Input placeholder="smtp.example.com" /></div>
            <div className="space-y-2"><Label>SMTP Port</Label><Input placeholder="587" /></div>
            <div className="flex items-center justify-between">
              <div><Label>Welcome Email</Label><p className="text-xs text-muted-foreground">Send welcome email on registration</p></div>
              <Switch defaultChecked />
            </div>
            <Button>Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4 mt-4">
          <div className="bg-card rounded-xl border border-border/50 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div><Label>Two-Factor Auth</Label><p className="text-xs text-muted-foreground">Require 2FA for admin accounts</p></div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div><Label>Session Timeout</Label><p className="text-xs text-muted-foreground">Auto-logout after inactivity</p></div>
              <Switch defaultChecked />
            </div>
            <Button>Save Changes</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
