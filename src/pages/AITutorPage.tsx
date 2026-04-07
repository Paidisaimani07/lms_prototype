import React, { useState } from "react";
import { Send, Brain, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AITutorPage = () => {
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hello! I'm your AI Tutor. Ask me anything about your courses, concepts, or help with assignments." },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { role: "user" as const, text: input }, { role: "bot" as const, text: "That's a great question! Let me explain..." }]);
    setInput("");
  };

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
          <Brain className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight">AI Tutor</h2>
          <p className="text-sm text-muted-foreground">Powered by AI • Always available</p>
        </div>
      </div>

      <div className="flex-1 bg-card rounded-xl border border-border/50 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "bot" && (
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-primary" />
              </div>
            )}
            <div className={`rounded-xl px-4 py-2.5 max-w-[70%] text-sm ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
              {msg.text}
            </div>
            {msg.role === "user" && (
              <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-accent" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Input placeholder="Ask anything..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} className="flex-1" />
        <Button onClick={send} size="icon"><Send className="h-4 w-4" /></Button>
      </div>
    </div>
  );
};

export default AITutorPage;
