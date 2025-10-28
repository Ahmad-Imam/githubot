import { auth, clerkClient } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import React from "react";
import { db } from "~/server/db";

export default async function SyncUser() {
  const { userId } = await auth();

  if (!userId) {
    return <div>Please sign in to sync your user data.</div>;
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const emailAddress = user.emailAddresses[0]?.emailAddress;

  if (!emailAddress) {
    return notFound();
  }

  if (!db || typeof db.user?.upsert !== "function") {
    throw new Error(
      "Prisma client not initialized or 'User' model missing (db.user.upsert not available). Check src/server/db.ts and prisma/schema.prisma.",
    );
  }

  await db.user.upsert({
    where: { email: emailAddress },
    create: {
      id: userId,
      email: emailAddress,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      imageUrl: user.imageUrl || "",
    },
    update: {
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      imageUrl: user.imageUrl || "",
    },
  });

  return redirect("/dashboard");
}
