"use client";
import { useUser } from "@clerk/nextjs";
import { Github } from "lucide-react";
import Link from "next/link";
import React from "react";
import useProject from "~/hooks/use-project";
import CommitLog from "./CommitLog";
import AskQuestion from "./AskQuestion";

export default function DashboardPage() {
  const { project } = useProject();

  return (
    <div className="">
      <div className="flex flex-wrap items-center justify-between gap-y-4">
        <div className="bg-primary w-fit rounded-md px-4 py-3">
          <div className="flex items-center">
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
        </div>

        <div className="h-4">
          <div className="flex items-center gap-4">
            Team Members InviteButton ArchiveButton
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap justify-between gap-4">
          <div className="flex-2/5">
            <AskQuestion />
          </div>
          <div className="flex-1/5 bg-blue-500">tests</div>
        </div>
      </div>

      <div className="mt-8">
        <CommitLog />
      </div>
    </div>
  );
}
