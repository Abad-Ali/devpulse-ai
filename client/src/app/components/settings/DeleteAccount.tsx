"use client";
import { Trash2, TriangleAlert } from "lucide-react";
import DeleteAccountDialog from "./DeleteAccountDialog";

const DeleteAccount = () => {
  return (
    <section className="space-y-3.5">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Danger Zone
          </h2>
          <TriangleAlert className="size-4 text-red-500"/>
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground">
          Manage the deletion of your DevPulse AI account.
        </p>
      </div>

      <div className="group flex flex-col gap-4 rounded-2xl border border-red-500/20 bg-red-500/[0.025] p-5 transition-colors hover:bg-red-500/[0.04] sm:flex-row sm:items-center">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10">
          <Trash2 className="size-[19px] text-red-500" strokeWidth={1.8}/>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground">
            Delete Your Account
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Your account will be deactivated and you will lose access to your account. To restore it, you must contact our support team. Self-service account recovery is not available.
          </p>
        </div>
        <DeleteAccountDialog/>
      </div>
    </section>
  );
};

export default DeleteAccount;