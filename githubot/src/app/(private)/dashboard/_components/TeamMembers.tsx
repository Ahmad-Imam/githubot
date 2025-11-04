"use client";
import React from "react";
import useProject from "~/hooks/use-project";
import { api } from "~/trpc/react";

export default function TeamMembers() {
  const { projectId } = useProject();
  const { data: teamMembers } = api.project.getTeamMembers.useQuery({
    projectId: projectId!,
  });

  return (
    <div className="flex items-start text-lg font-semibold">
      Members:{" "}
      {teamMembers?.map((member) => (
        <div key={member.id} className="mx-2 flex items-center gap-2">
          <img
            src={member.user.imageUrl || ""}
            alt={member.user.firstName || "User"}
            className="size-8 rounded-full"
          />
        </div>
      ))}
    </div>
  );
}
