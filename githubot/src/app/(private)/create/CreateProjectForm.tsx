"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import useRefetch from "~/hooks/use-refetch";

import { api } from "~/trpc/react";

type FormInput = {
  repoUrl: string;
  projectName: string;
  githubToken?: string;
};

export default function CreateProjectForm() {
  const { register, handleSubmit, reset } = useForm<FormInput>();
  const createProject = api.project.createProject.useMutation();
  const router = useRouter();

  const refetch = useRefetch();

  function onSubmit(data: FormInput) {
    createProject.mutate(data, {
      onSuccess: () => {
        reset();
        refetch();
        toast.success("Project created successfully!");
        router.push("/dashboard");
      },
      onError: (error) => {
        console.log("Error creating project:", error);
        toast.error("Error creating project: " + error.message);
      },
    });
  }
  return (
    <div>
      {" "}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="my-4 flex flex-col gap-4"
      >
        <Label>Github Repo URL</Label>
        <Input
          type="text"
          required
          placeholder="Github Repo URL"
          {...register("repoUrl", { required: true })}
        />
        <Label>Project Name</Label>
        <Input
          type="text"
          required
          placeholder="Project Name"
          {...register("projectName", { required: true })}
        />
        <Label>Github Token (Only for private repos)</Label>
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
  );
}
