"use client";
import React, { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import useProject from "~/hooks/use-project";

export default function AskQuestion() {
  const { project } = useProject();

  const [question, setQuestion] = useState("");

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Ask a question</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <Textarea
              placeholder="Which file starts the application"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="h-4"></div>
            <Button type="submit">Ask Githubot</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
