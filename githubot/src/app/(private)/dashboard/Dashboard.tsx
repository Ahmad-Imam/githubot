"use client";
import { useUser } from "@clerk/nextjs";
import { Github } from "lucide-react";
import Link from "next/link";
import React, { Suspense } from "react";
import useProject from "~/hooks/use-project";
import CommitLog from "./_components/CommitLog";
import AskQuestion from "./_components/AskQuestion";
import ArchiveButton from "./_components/ArchiveButton";
import InviteButton from "./_components/InviteButton";
import TeamMembers from "./_components/TeamMembers";

export default function Dashboard() {
  const { project, projectId, isLoadingProjects } = useProject();

  if (isLoadingProjects) {
    return <div>Loading projects...</div>;
  }

  return (
    <>
      {!projectId ? (
        <p className="text-muted-foreground mt-2">
          Please select or create a project to view the dashboard.
        </p>
      ) : (
        <div className="flex flex-col">
          <div className="flex w-full flex-col">
            <div className="flex items-center justify-between gap-4">
              <div className="bg-primary flex items-center rounded-md px-3 py-2">
                <Github className="size-5 text-white" />
                <div className="ml-2">
                  <p className="text-sm font-medium text-white">
                    The project is linked to{" "}
                    <Link
                      href={project?.repoUrl ?? ""}
                      target="_blank"
                      className="inline-flex items-center text-white/80 hover:underline"
                    >
                      {project?.repoUrl}
                    </Link>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <TeamMembers />
                <InviteButton />
                <ArchiveButton />
              </div>
            </div>

            <div className="mt-4 w-full">
              <AskQuestion />
            </div>
          </div>

          <div className="mt-8">
            <CommitLog />
          </div>
        </div>
      )}
    </>
  );
}
