"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import useRefetch from "~/hooks/use-refetch";

import { api } from "~/trpc/react";

type FormInput = {
  repoUrl: string;
  projectName: string;
  githubToken?: string;
};

export default function CreatePage(): React.JSX.Element {
  const { register, handleSubmit, reset } = useForm<FormInput>();
  const createProject = api.project.createProject.useMutation();

  const refetch = useRefetch();

  function onSubmit(data: FormInput) {
    createProject.mutate(data, {
      onSuccess: () => {
        reset();
        refetch();
        toast.success("Project created successfully!");
      },
      onError: (error) => {
        toast.error("Error creating project: " + error.message);
      },
    });
  }

  return (
    <div className="flex h-full items-center justify-center gap-12 bg-white">
      <Card>
        <CardContent>
          <div>
            <h1 className="text-2xl font-semibold">Link Your Github Repo</h1>
            <p className="text-muted-foreground text-sm">
              Enter url to link it to Githubot
            </p>
          </div>
          <div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="my-4 flex flex-col gap-4"
            >
              <Input
                type="text"
                required
                placeholder="Github Repo URL"
                {...register("repoUrl", { required: true })}
              />
              <Input
                type="text"
                required
                placeholder="Project Name"
                {...register("projectName", { required: true })}
              />
              <Input
                type="text"
                placeholder="Github Token"
                {...register("githubToken")}
              />
              <Button type="submit" disabled={createProject.isPending}>
                {createProject.isPending ? "Creating..." : "Create Project"}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
