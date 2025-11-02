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

import MDEditor from "@uiw/react-md-editor";
import { set } from "date-fns";
import CodeReference from "./CodeReference";
import { api } from "~/trpc/react";
import { toast } from "sonner";
import useRefetch from "~/hooks/use-refetch";

export default function AskQuestion() {
  const { project } = useProject();
  const [question, setQuestion] = useState("");

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [fileReferences, setFileReferences] = useState<
    { fileName: string; sourceCode: string; summary: string }[]
  >([]);

  const [answer, setAnswer] = useState<string>("");

  const saveAnswer = api.project.saveAnswer.useMutation();

  const refetch = useRefetch();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setAnswer("");
    setFileReferences([]);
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
    <div className="bg-green-500">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[80vh] max-w-7xl min-w-[80vw] overflow-y-scroll">
          <DialogHeader>
            <div className="flex justify-between gap-2">
              <Button
                variant="outline"
                disabled={saveAnswer.isPending}
                onClick={() => {
                  saveAnswer.mutate(
                    {
                      projectId: project?.id!,
                      question,
                      fileReferences,
                      answer,
                    },
                    {
                      onSuccess: (data) => {
                        toast.success("Answer saved successfully");
                        refetch();
                      },
                      onError: (error) => {
                        toast.error("Failed to save answer: " + error.message);
                      },
                    },
                  );
                }}
              >
                Save Answer
              </Button>
              <DialogTitle>Image</DialogTitle>
            </div>
          </DialogHeader>
          <div>Result:</div>
          <div data-color-mode="light" className="max-h-[60vh] overflow-y-auto">
            <MDEditor.Markdown
              source={answer}
              style={{
                backgroundColor: "transparent",
                color: "black",
                border: "none",
              }}
              className="h-full! max-h-[40vh] w-full overflow-scroll p-4"
            />
          </div>

          <div className="h-8"></div>

          <CodeReference fileReferences={fileReferences} />

          <Button type="button" onClick={() => setOpen(false)}>
            Close
          </Button>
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
            <Button className="w-full" type="submit" disabled={loading}>
              Ask Githubot
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
