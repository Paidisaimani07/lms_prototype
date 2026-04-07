import React, { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const CodeLabPage = () => {
  const [code, setCode] = useState(`function greet(name) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("World"));`);
  const [output, setOutput] = useState("");

  const run = () => setOutput("Hello, World!");

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Code Lab</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Practice coding in the browser</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => { setCode(""); setOutput(""); }}><RotateCcw className="h-4 w-4 mr-1" />Reset</Button>
          <Button size="sm" onClick={run}><Play className="h-4 w-4 mr-1" />Run</Button>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-full bg-card rounded-xl border border-border/50 p-4 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
          spellCheck={false}
        />
        <div className="bg-card rounded-xl border border-border/50 p-4 font-mono text-sm overflow-auto">
          <p className="text-xs text-muted-foreground mb-2">Output:</p>
          <pre className="text-success">{output || "// Run your code to see output"}</pre>
        </div>
      </div>
    </div>
  );
};

export default CodeLabPage;
