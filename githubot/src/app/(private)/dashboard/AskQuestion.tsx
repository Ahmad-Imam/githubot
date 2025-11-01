"use client";

import React, { useState } from "react";
import { askQuestionAction } from "~/app/actions/actions";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Textarea } from "~/components/ui/textarea";
import useProject from "~/hooks/use-project";
import { readStreamableValue } from "@ai-sdk/rsc";
import { set } from "date-fns";
import { se } from "date-fns/locale";

export default function AskQuestion() {
  const { project } = useProject();
  const [question, setQuestion] = useState("");

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [fileReferences, setFileReferences] = useState<
    { fileName: string; sourceCode: string; summary: string }[]
  >([]);

  const [answer, setAnswer] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!project?.id) return;
    setOpen(true);

    console.log("Question submitted:", question);

    const { output, filesUsed } = await askQuestionAction(question, project.id);
    setFileReferences(filesUsed);

    for await (const delta of readStreamableValue(output)) {
      console.log("Received delta:", delta);
      if (delta) {
        setAnswer((prev) => prev + delta);
      }
    }
    setLoading(false);
  }

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Image</DialogTitle>
          </DialogHeader>
          <div>Result:</div>
          {answer}
          <h1>Files used</h1>
          {fileReferences?.map((file) => (
            <div key={file.fileName}>
              <h2>{file.fileName}</h2>
            </div>
          ))}
        </DialogContent>
      </Dialog>

      <div className="h-8"></div>
      <Card className="w-2/4">
        <CardHeader>
          <CardTitle>Ask a question</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => handleSubmit(e)}>
            <Textarea
              placeholder="Which file starts the application"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="h-4"></div>
            <Button className="w-full" type="submit">
              Ask Githubot
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
