"use client";
import React from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import useProject from "~/hooks/use-project";
import useRefetch from "~/hooks/use-refetch";
import { api } from "~/trpc/react";

export default function ArchiveButton() {
  const archiveProject = api.project.archiveProject.useMutation();
  const { projectId, setProjectId } = useProject();
  const refetch = useRefetch();

  const handleArchive = async () => {
    archiveProject.mutate(
      { projectId: projectId! },

      {
        onSuccess: () => {
          toast.success("Project archived successfully");
          setProjectId(null);
          refetch();
        },
        onError: (error) => {
          toast.error(`Error archiving project: ${error.message}`);
        },
      },
    );
  };

  return (
    <Button
      disabled={archiveProject.isPending}
      variant="destructive"
      onClick={handleArchive}
      size={"sm"}
    >
      Archive Project
    </Button>
  );
}
