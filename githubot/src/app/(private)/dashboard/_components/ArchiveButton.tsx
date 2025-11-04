"use client";
import React from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import useProject from "~/hooks/use-project";
import useRefetch from "~/hooks/use-refetch";
import { api } from "~/trpc/react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "~/components/ui/alert-dialog";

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
    <>
      <AlertDialog>
        <AlertDialogTrigger>
          {" "}
          <Button variant="destructive" size={"sm"}>
            Archive Project
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              project in this application for all users.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>{" "}
            <Button
              disabled={archiveProject.isPending}
              variant="destructive"
              onClick={handleArchive}
              size={"sm"}
            >
              Confirm
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
