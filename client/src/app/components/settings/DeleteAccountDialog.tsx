"use client";
import { useState } from "react";
import { Trash2, AlertTriangle, ShieldAlert, X, Loader2, CheckCircle2, RotateCcw, LifeBuoy } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import axios from "axios";
import { deleteAccount } from "@/lib/api/user.api";

export default function DeleteAccountDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const handleReset = () => {
    setConfirmation("");
    toast.info("Confirmation has been reset.");
  };

  const handleDelete = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (confirmation !== "DELETE") {
      toast.error('Please type "DELETE" to confirm.');
      return;
    }

    try {
      setLoading(true);

      const res = await deleteAccount();

      if (res.success) {
        toast.success(res.message || "Your account has been deleted successfully.");
        setConfirmation("");
        setOpen(false);
        window.location.href = "/login";
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Unable to delete your account. Please try again.";
        toast.error(message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open}
      onOpenChange={(value) => {
        if (!loading) {
          setOpen(value);
          if (!value) {
            setConfirmation("");
          }
        }
      }}
    >
      <DialogTrigger>
        <Button type="button" variant="outline" className="cursor-pointer rounded-lg border-red-500/20 bg-background/60 px-3 text-xs font-medium text-red-500 shadow-none transition-all hover:bg-red-500/10 hover:text-red-600">
          <Trash2 className="mr-2 size-3.5"/>
          Delete Account
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-1rem)] max-w-[480px] max-h-none overflow-visible gap-0 rounded-2xl border border-neutral-200 bg-white p-0 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 sm:w-[calc(100%-2rem)]">
        <form onSubmit={handleDelete}>
          <DialogHeader className="border-b border-neutral-200 px-4 py-4 text-left dark:border-neutral-800 sm:px-5">
            <div className="flex items-center gap-3">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                <Trash2 className="size-4 text-red-500"/>
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle className="text-sm font-bold">
                  Delete Account
                </DialogTitle>

                <DialogDescription className="mt-1 text-xs leading-5 text-neutral-500">
                  We're sorry to see you go. Please review the information below before continuing.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex items-start gap-2 rounded-xl border border-red-500/15 bg-red-500/5 p-3">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-red-500"/>
              <div>
                <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                  Important: Account deletion
                </p>
                <p className="mt-1 text-[10px] leading-4 text-neutral-500 dark:text-neutral-400">
                  Your account will be soft deleted and marked as inactive in our system. Your data will not be immediately removed from the database.
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800">
              <p className="text-xs font-semibold">
                What happens when you delete your account?
              </p>

              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-red-500"/>
                <p className="text-[10px] leading-4 text-neutral-500">
                  You will lose access to your account and its associated services.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-red-500"/>
                <p className="text-[10px] leading-4 text-neutral-500">
                  Your account will be marked as deleted rather than immediately erased from our database.
                </p>
              </div>

              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-red-500"/>
                <p className="text-[10px] leading-4 text-neutral-500">
                  If you wish to recover your deleted account, you must contact the DevPulse AI team for assistance. Account recovery is not automatic and is subject to approval.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="deleteConfirmation" className="text-xs font-medium">
                Type DELETE to confirm
                <span className="ml-1 text-red-500">*</span>
              </Label>

              <Input id="deleteConfirmation" name="deleteConfirmation" type="text" value={confirmation} onChange={(e) =>setConfirmation(e.target.value)} placeholder="Type DELETE here" autoComplete="off" required disabled={loading} className="h-10 rounded-lg bg-neutral-50 text-xs dark:bg-neutral-900/50"/>
              {confirmation.length > 0 && (
                <div className={`flex items-center gap-1.5 pt-1 text-[10px] ${confirmation === "DELETE" ? "text-emerald-500" : "text-red-500"}`}>
                  {confirmation === "DELETE" ? (
                    <CheckCircle2 className="size-3.5"/>
                  ) : (
                    <AlertTriangle className="size-3.5"/>
                  )}
                  {confirmation === "DELETE" ? "Confirmation successful" : 'Please type exactly "DELETE"'}
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="flex flex-row items-center justify-between gap-2 border-t border-neutral-200 bg-neutral-50/70 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/40 sm:px-5">
            <Button type="button" variant="ghost" onClick={handleReset} disabled={loading} className="h-9 cursor-pointer rounded-lg px-2.5 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
              <RotateCcw className="mr-1.5 size-3.5"/>
              Reset
            </Button>

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" disabled={loading} onClick={() => setOpen(false)} className="h-9 cursor-pointer rounded-lg px-3 text-xs">
                <X className="mr-1 size-3.5"/>
                Cancel
              </Button>

              <Button type="submit" disabled={loading || confirmation !== "DELETE"} className="h-9 cursor-pointer rounded-lg bg-red-500 px-3 text-xs font-semibold text-white shadow-sm shadow-red-500/20 transition-all hover:bg-red-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4">
                {loading ? (
                  <>
                    <Loader2 className="mr-1.5 size-3.5 animate-spin"/>
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-1.5 size-3.5"/>
                    Delete Account
                  </>
                )}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
