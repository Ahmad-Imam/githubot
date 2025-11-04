"use client";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import React from "react";
import useProject from "~/hooks/use-project";
import { api } from "~/trpc/react";

export default function CommitLog() {
  const { projectId, project } = useProject();

  if (!projectId) {
    return <div>No project selected</div>;
  }

  const { data: commits } = api.project.getCommits.useQuery({ projectId });

  return (
    <div className="w-full">
      <div className="relative">
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-4 w-px bg-gray-200"
        />
        <ul className="space-y-6">
          {commits?.length != 0 ? (
            commits?.map((commit, idx) => (
              <li key={commit.id} className="relative flex items-start gap-4">
                <img
                  src={commit.commitAuthorAvatarUrl}
                  alt={commit.commitMessage}
                  className="relative z-10 mt-1 size-8 flex-none rounded-full bg-white ring-2 ring-white"
                />

                <div className="flex-1 space-y-2">
                  <div className="rounded-md bg-white p-3 ring-1 ring-gray-200 ring-inset">
                    <div className="flex items-center justify-between gap-x-4">
                      <Link
                        href={`${project?.repoUrl}/commit/${commit.commitHash}`}
                        target="_blank"
                        className="py-0.5 text-sm leading-5 text-gray-500 hover:text-gray-700"
                      >
                        <span className="text-sm font-medium text-gray-900">
                          {commit.commitAuthorName}
                        </span>{" "}
                        <span className="inline-flex items-center">
                          committed on {commit.commitDate.toLocaleDateString()}{" "}
                          <ExternalLink className="ml-1 size-4" />
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="font-semibold text-gray-900">
                    {commit.commitMessage}
                  </div>

                  <pre className="text-sm leading-6 whitespace-pre-wrap text-gray-500">
                    {commit.summary || "No summary available."}
                  </pre>
                </div>
              </li>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">
              No commits found.
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}
