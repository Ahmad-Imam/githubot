import React from "react";

import { Card, CardContent } from "~/components/ui/card";
import CreateProjectForm from "./CreateProjectForm";

export default function CreatePage(): React.JSX.Element {
  return (
    <div className="flex h-full items-center justify-center gap-12 bg-white">
      <Card className="w-2xl">
        <CardContent>
          <div>
            <h1 className="text-2xl font-semibold">Link Your Github Repo</h1>
            <p className="text-muted-foreground text-sm">
              Enter url to link it to Githubot
            </p>
          </div>
          <div>
            <CreateProjectForm />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
