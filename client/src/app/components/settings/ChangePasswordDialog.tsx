"use client";
import { useState } from "react";
import { LockKeyhole, Eye, EyeOff, KeyRound, ShieldCheck, RotateCcw, X, Save, CheckCircle2, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import axios from "axios";
import { changePassword } from "@/lib/api/user.api";

export default function ChangePasswordDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Toggle password visibility
  const togglePassword = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleReset = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setShowPasswords({
      currentPassword: false,
      newPassword: false,
      confirmPassword: false
    });
    toast.info("Password form has been reset.");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = formData;
    if (!currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (!newPassword) {
      toast.error("Please enter your new password.");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }
    if (currentPassword === newPassword) {
      toast.error("New password must be different from current password.");
      return;
    }
    if (!confirmPassword) {
      toast.error("Please confirm your new password.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        currentPassword,
        newPassword,
        confirmPassword
      };

      const res = await changePassword(payload);

      if (res.success) {
        toast.success(res.message || "Password changed successfully.");
        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        });
        setOpen(false);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Failed to update password.";
        toast.error(message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const passwordsMatch = formData.confirmPassword.length > 0 && formData.newPassword === formData.confirmPassword;

  return (
    <Dialog open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) {
          setFormData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
          });
          setShowPasswords({
            currentPassword: false,
            newPassword: false,
            confirmPassword: false
          });
        }
      }}>
      <DialogTrigger>
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer rounded-lg border-border/70 bg-background/60 px-3 text-xs font-medium shadow-none transition-all hover:bg-muted">
          <KeyRound className="mr-2 size-3.5"/>
          Change Password
        </Button>
      </DialogTrigger>

      <DialogContent
        className="w-[calc(100%-1rem)] max-w-[480px] max-h-none overflow-visible gap-0 rounded-2xl border border-neutral-200 bg-white p-0 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 sm:w-[calc(100%-2rem)]">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b border-neutral-200 px-4 py-4 text-left dark:border-neutral-800 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                <LockKeyhole className="size-4 text-emerald-500"/>
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle className="text-sm font-bold">
                  Change Password
                </DialogTitle>
                <DialogDescription className="mt-1 text-xs leading-5 text-neutral-500">
                  Update your password to keep your account secure.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex items-start gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-500"/>
              <div>
                <p className="text-xs font-semibold">
                  Keep your account protected
                </p>
                <p className="mt-1 text-[10px] leading-4 text-neutral-500 dark:text-neutral-400">
                  Choose a strong password that you haven't used before.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="currentPassword" className="text-xs font-medium">
                Current Password
                <span className="ml-1 text-emerald-500">*</span>
              </Label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"/>
                <Input id="currentPassword" name="currentPassword" type={showPasswords.currentPassword ? "text" : "password"} value={formData.currentPassword} onChange={handleChange} placeholder="Enter your current password" autoComplete="current-password" required className="h-10 rounded-lg bg-neutral-50 pl-9 pr-10 text-xs dark:bg-neutral-900/50"/>

                <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => togglePassword("currentPassword")} aria-label="Toggle current password visibility" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-emerald-500">
                  {showPasswords.currentPassword ? (
                    <EyeOff className="size-4"/>
                  ) : (
                    <Eye className="size-4"/>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="newPassword" className="text-xs font-medium">
                New Password
                <span className="ml-1 text-emerald-500">*</span>
              </Label>

              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"/>
                <Input id="newPassword" name="newPassword" type={showPasswords.newPassword ? "text" : "password"} value={formData.newPassword} onChange={handleChange} placeholder="Enter your new password" autoComplete="new-password" required className="h-10 rounded-lg bg-neutral-50 pl-9 pr-10 text-xs dark:bg-neutral-900/50"/>

                <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => togglePassword("newPassword")} aria-label="Toggle new password visibility" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-emerald-500">
                  {showPasswords.newPassword ? (
                    <EyeOff className="size-4"/>
                  ) : (
                    <Eye className="size-4"/>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1.5 pt-1 text-[10px] text-neutral-500">
                <CheckCircle2
                  className={`size-3.5 ${formData.newPassword.length >= 8 ? "text-emerald-500" : "text-neutral-400"}`}/>
                Minimum 8 characters
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-xs font-medium">
                Confirm New Password
                <span className="ml-1 text-emerald-500">*</span>
              </Label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"/>
                <Input id="confirmPassword" name="confirmPassword" type={showPasswords.confirmPassword ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter your new password" autoComplete="new-password" required className="h-10 rounded-lg bg-neutral-50 pl-9 pr-10 text-xs dark:bg-neutral-900/50"/>

                <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => togglePassword("confirmPassword")} aria-label="Toggle confirm password visibility" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-emerald-500">
                  {showPasswords.confirmPassword ? (
                    <EyeOff className="size-4"/>
                  ) : (
                    <Eye className="size-4"/>
                  )}
                </button>
              </div>

              {formData.confirmPassword.length > 0 && (
                <div className={`flex items-center gap-1.5 pt-1 text-[10px] ${ passwordsMatch ? "text-emerald-500" : "text-red-500"}`}>
                  {passwordsMatch ? (
                    <CheckCircle2 className="size-3.5"/>
                  ) : (
                    <AlertCircle className="size-3.5"/>
                  )}

                  {passwordsMatch ? "Passwords match" : "Passwords do not match"}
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

              <Button
                type="submit"
                disabled={loading}
                className="h-9 cursor-pointer rounded-lg bg-emerald-500 px-3 text-xs font-semibold text-white shadow-sm shadow-emerald-500/20 transition-all hover:bg-emerald-600 active:scale-95 sm:px-4">
                <Save className="mr-1.5 size-3.5"/>
                {loading ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
