import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";
import { db } from "~/server/db";

type JoinProjectPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function JoinProjectPage({
  params,
}: JoinProjectPageProps) {
  const { projectId } = await params;

  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const dbUser = await db.user.findUnique({
    where: {
      id: userId,
    },
  });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  if (!dbUser) {
    await db.user.create({
      data: {
        id: user.id,
        email: user.emailAddresses[0]?.emailAddress || "",
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        imageUrl: user.imageUrl || "",
      },
    });
  }

  const project = await db.project.findUnique({
    where: {
      id: projectId,
    },
  });

  if (!project) {
    redirect("/(private)/dashboard");
  }

  try {
    await db.userProject.create({
      data: {
        userId: userId,
        projectId: projectId,
      },
    });
  } catch (e) {
    console.error("Error adding user to project:", e);
  }

  return redirect(`/dashboard`);
}
