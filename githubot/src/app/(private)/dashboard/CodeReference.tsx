"use client";
import React from "react";
import { Button } from "~/components/ui/button";
import { Tabs, TabsContent } from "~/components/ui/tabs";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { lucario } from "react-syntax-highlighter/dist/esm/styles/prism";

type CodeReferenceProps = {
  fileReferences: { fileName: string; sourceCode: string; summary: string }[];
};

export default function CodeReference({ fileReferences }: CodeReferenceProps) {
  const [activeTab, setActiveTab] = React.useState(fileReferences[0]?.fileName);

  React.useEffect(() => {
    setActiveTab(fileReferences[0]?.fileName);
  }, [fileReferences]);

  if (fileReferences.length === 0) {
    return <div>No file references available.</div>;
  }
  return (
    <div className="max-w-[70vw]">
      <h1>Files used</h1>
      <Tabs value={activeTab}>
        <div className="flex gap-2 overflow-scroll rounded-md bg-gray-200 p-1">
          {fileReferences.map((file) => (
            <Button
              key={file.fileName}
              onClick={() => setActiveTab(file.fileName)}
              className={`text-muted-foreground hover:bg-muted rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === file.fileName ? "bg-primary text-primary-foreground" : ""} `}
            >
              {file.fileName}
            </Button>
          ))}
        </div>

        {fileReferences.map((file) => (
          <TabsContent
            key={file.fileName}
            value={file.fileName}
            className="max-h-[40vh] max-w-7xl overflow-scroll rounded-md"
          >
            <SyntaxHighlighter
              language="typescript"
              style={lucario}
              className="p-4 text-sm leading-6 whitespace-pre-wrap text-gray-500"
            >
              {file.sourceCode || "No source code available."}
            </SyntaxHighlighter>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
