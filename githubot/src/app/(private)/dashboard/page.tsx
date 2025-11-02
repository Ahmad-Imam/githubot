"use client";
import { useUser } from "@clerk/nextjs";
import { Github } from "lucide-react";
import Link from "next/link";
import React from "react";
import useProject from "~/hooks/use-project";
import CommitLog from "./CommitLog";
import AskQuestion from "./AskQuestion";
import ArchiveButton from "./ArchiveButton";
import InviteButton from "./InviteButton";
import TeamMembers from "./TeamMembers";

export default function DashboardPage() {
  const { project, projectId } = useProject();

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {!projectId ? (
        <p className="text-muted-foreground mt-2">
          Please select or create a project to view the dashboard.
        </p>
      ) : (
        <div className="flex flex-col">
          <div className="flex w-full flex-col">
            <div className="flex items-center justify-between gap-y-4">
              <div className="bg-primary flex items-center rounded-md px-3 py-2">
                <Github className="size-5 text-white" />
                <div className="ml-2">
                  <p className="text-sm font-medium text-white">
                    The project is linked to{" "}
                    <Link
                      href={project?.repoUrl ?? ""}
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
    </div>
  );
}
