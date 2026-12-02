"use client";
import { useState, useEffect } from "react";
import { Pencil, Save, UserRound, AtSign, Camera, RotateCcw, X, Upload, Trash2, User, ImagePlus, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { updateProfile } from "@/lib/api/user.api";
import { setUser } from "@/lib/redux/features/auth/authSlice";
import axios from "axios";

const UpdateProfileDialog = () => {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setUsername(user.username || "");
      setEmail(user.email || "");
      setBio(user.bio || "");
      setImage(user.avatar || "");
    }
  }, [user]);

  // Upload image
  const handleImage = (e) => {
    const selectedImage = e.target.files[0];
    if (!selectedImage) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selectedImage.type)) {
      toast.error("Please select JPG, PNG or WebP image.");
      e.target.value = "";
      return;
    }
    if (selectedImage.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedImage);
    setImage(URL.createObjectURL(selectedImage));
  };

  const removeImage = () => {
    setImage("");
    setFile(null);
  };

  const handleReset = () => {
    setName(user?.name || "");
    setUsername(user?.username || "");
    setEmail(user?.email || "");
    setBio(user?.bio || "");
    setImage(user?.avatar || "");
    setFile(null);

    toast.info("Profile form reset.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
  
    if (!username.trim()) {
      toast.error("Please enter your username.");
      return;
    }
  
    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("username", username.trim());
    formData.append("email", email.trim());
    formData.append("bio", bio.trim());
  
    if (file) {
      formData.append("avatar", file);
    }
  
    try {
      setLoading(true);
  
      const data = await updateProfile(formData);
  
      if (data.success) {
        toast.success(data.message || "Profile updated successfully!");
  
        if (data.user) {
          dispatch(setUser(data.user));
        }
  
        setOpen(false);
        return;
      } else {
        toast.error(data.message || "Failed to update profile.");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Failed to update profile.";
        toast.error(message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button type="button" className="group h-9 rounded-xl bg-emerald-500 px-4 text-xs font-semibold text-white shadow-sm shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-md active:scale-95">
          <Pencil className="mr-2 size-3.5 transition-transform group-hover:-rotate-6"/>
          Update Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-1rem)] max-w-[600px] gap-0 overflow-visible rounded-2xl border border-neutral-200 bg-white p-0 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 sm:w-[calc(100%-2rem)]">

        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b border-neutral-200 px-4 py-3.5 text-left dark:border-neutral-800 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <Pencil className="size-4 text-emerald-500"/>
              </div>

              <div>
                <DialogTitle className="text-sm font-bold">
                  Update Profile
                </DialogTitle>
                <DialogDescription className="mt-0.5 text-xs text-neutral-500">
                  Manage your personal information and profile picture.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 p-4 sm:p-5">
            <section className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-900/40">
              <div className="mb-3 flex items-center gap-2">
                <Camera className="size-3.5 text-emerald-500"/>
                <h3 className="text-xs font-semibold">
                  Profile Picture
                </h3>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative shrink-0">
                  <Avatar className="size-16 border-2 border-emerald-500/30 shadow-sm sm:size-[72px]">
                    <AvatarImage src={image} alt="Profile preview" className="object-cover"/>
                    <AvatarFallback className="bg-emerald-500/10 text-emerald-600">
                      <UserRound className="size-7"/>
                    </AvatarFallback>
                  </Avatar>

                  <span className="absolute bottom-0 right-0 flex size-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white dark:border-neutral-950">
                    <Camera className="size-2.5"/>
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold sm:text-sm">
                    Upload your photo
                  </p>
                  <p className="mt-1 text-[10px] text-neutral-500 sm:text-xs">
                    JPG, PNG or WebP. Maximum size 5MB.
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">

                    <Button type="button" size="sm"
                      onClick={() =>
                        document.getElementById("profileImage").click()
                      }
                      className="h-8 rounded-lg bg-emerald-500 px-3 text-[11px] text-white hover:bg-emerald-600">
                      <Upload className="mr-1.5 size-3"/>

                      {file ? "Change Photo" : "Upload Photo"}
                    </Button>

                    {image && (
                      <Button type="button" size="sm" variant="outline" onClick={removeImage} className="h-8 rounded-lg px-3 text-[11px] text-red-500">
                        <Trash2 className="mr-1.5 size-3"/>
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {file && (
                <p className="mt-2 truncate text-[10px] text-emerald-600">
                  {file.name}
                </p>
              )}

              <input id="profileImage" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImage} className="hidden"/>
            </section>

            <section>
              <div className="mb-3 flex items-center gap-2">
                <User className="size-3.5 text-emerald-500"/>
                <h3 className="text-xs font-semibold">
                  Personal Information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-medium">
                    Full Name <span className="text-emerald-500">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"/>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" maxLength={60} className="h-10 rounded-lg bg-neutral-50 pl-9 text-xs dark:bg-neutral-900/50"/>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="username" className="text-xs font-medium">
                    Username <span className="text-emerald-500">*</span>
                  </Label>

                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
                    <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="your_username" maxLength={30} className="h-10 rounded-lg bg-neutral-50 pl-9 text-xs dark:bg-neutral-900/50"/>
                  </div>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="email" className="text-xs font-medium">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"/>
                    <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="h-10 rounded-lg bg-neutral-50 pl-9 text-xs dark:bg-neutral-900/50"/>
                  </div>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bio" className="text-xs font-medium">
                      About You
                      <span className="ml-1 font-normal text-neutral-400">
                        (Optional)
                      </span>
                    </Label>
                    <span className="text-[10px] text-neutral-400">
                      {bio.length}/160
                    </span>
                  </div>

                  <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell people something interesting about yourself..." maxLength={160} rows={2} className="min-h-[64px] resize-none rounded-lg bg-neutral-50 text-xs dark:bg-neutral-900/50"/>
                </div>
              </div>
            </section>

            <div className="flex items-start gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/5 px-3 py-2.5">
              <ImagePlus className="mt-0.5 size-3.5 shrink-0 text-emerald-500"/>
              <p className="text-[10px] leading-4 text-neutral-500 dark:text-neutral-400">
                Your existing profile information is loaded from Redux. Connect your update API to save changes permanently.
              </p>
            </div>
          </div>

          <DialogFooter className="flex flex-row items-center justify-between gap-2 border-t border-neutral-200 bg-neutral-50/70 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/40 sm:px-5">
            <Button type="button" variant="ghost" onClick={handleReset} className="h-9 rounded-lg px-2.5 text-xs text-neutral-500">
              <RotateCcw className="mr-1.5 size-3.5"/>
              Reset
            </Button>

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} className="h-9 rounded-lg px-3 text-xs">
                <X className="mr-1 size-3.5"/>
                Cancel
              </Button>

              <Button type="submit" className="h-9 rounded-lg bg-emerald-500 px-3 text-xs font-semibold text-white shadow-sm shadow-emerald-500/20 hover:bg-emerald-600 active:scale-95 sm:px-4">
                <Save className="mr-1.5 size-3.5"/>
                Save Changes
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default UpdateProfileDialog;