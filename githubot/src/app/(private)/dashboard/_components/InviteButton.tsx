"use client";
import React from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import useProject from "~/hooks/use-project";

export default function InviteButton() {
  const { projectId } = useProject();

  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite members to project</DialogTitle>
            <p className="text-sm">
              Send an invitation link to your team members.
            </p>

            <Input
              className="mt-4"
              readOnly
              onClick={() => {
                navigator.clipboard.writeText(
                  `${window.location.origin}/join/${projectId}`,
                );
                toast.success("Invitation link copied to clipboard");
              }}
              value={`${window.location.origin}/join/${projectId}`}
            />
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Button onClick={() => setOpen(true)}>Invite Members</Button>
    </div>
  );
}
