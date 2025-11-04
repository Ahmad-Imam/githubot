"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import useProject from "~/hooks/use-project";
import { api } from "~/trpc/react";
import AskQuestion from "../dashboard/_components/AskQuestion";
import MDEditor from "@uiw/react-md-editor";
import CodeReference from "../dashboard/_components/CodeReference";

export default function QA() {
  const { projectId, isLoadingProjects } = useProject();

  const enabled = Boolean(projectId) && !isLoadingProjects;
  const pid = projectId ?? "";
  const { data: questions = [] } = api.project.getQuestions.useQuery(
    { projectId: pid },
    { enabled },
  );

  const [questionIndex, setQuestionIndex] = React.useState(0);
  const question = questions?.[questionIndex];

  if (isLoadingProjects) {
    return <div>Loading questions...</div>;
  }
  return (
    <div>
      {projectId ? (
        <Sheet>
          <AskQuestion />
          <div className="h-4"></div>
          <div className="text-xl font-semibold">Saved Questions</div>
          <div className="h-2"></div>

          <div className="flex flex-col gap-4">
            {questions?.length === 0 ? (
              <p className="text-muted-foreground">
                No questions have been asked yet.
              </p>
            ) : (
              questions?.map((q, index) => (
                <div key={q.id} className="rounded-md border p-4">
                  <SheetTrigger onClick={() => setQuestionIndex(index)}>
                    <div className="shadow-border flex items-center gap-4 rounded-lg bg-white p-4">
                      <img
                        src={q.user.imageUrl ?? ""}
                        className="rounded-full"
                        height={30}
                        width={30}
                      />

                      <div className="flex flex-col text-left">
                        <div className="flex items-center gap-2">
                          <p className="line-clamp-1 text-lg font-medium text-gray-700">
                            {q.question}
                          </p>
                          <span className="text-xs whitespace-nowrap text-gray-400">
                            {q.createdAt.toLocaleDateString()}
                          </span>
                        </div>

                        <div className="line-clamp-1 text-sm text-gray-800">
                          {q.answer || "No answer saved."}
                        </div>
                      </div>
                    </div>
                  </SheetTrigger>
                </div>
              ))
            )}
          </div>

          {question && (
            <SheetContent className="h-[80vh] overflow-scroll p-4 sm:max-w-[80vw]">
              <SheetHeader>
                <SheetTitle>Question: {question.question}</SheetTitle>
                <div data-color-mode="light">
                  <MDEditor.Markdown
                    source={question.answer || "No answer saved."}
                    className="max-h-[70vh] overflow-y-auto"
                  />
                </div>

                <CodeReference
                  fileReferences={
                    Array.isArray(question.fileReferences)
                      ? (question.fileReferences as {
                          fileName: string;
                          sourceCode: string;
                          summary: string;
                        }[])
                      : []
                  }
                />
              </SheetHeader>
            </SheetContent>
          )}
        </Sheet>
      ) : (
        <p className="text-muted-foreground mt-2">
          Please select or create a project to view the dashboard.
        </p>
      )}
    </div>
  );
}
