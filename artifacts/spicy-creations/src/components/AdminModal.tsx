import { useState, useRef } from "react";
import { X, Trash2, Upload, User } from "lucide-react";
import type { Designer, GalleryImage } from "../types";

interface AdminModalProps {
  designer?: Designer | null;
  onClose: () => void;
  onSave: (data: Omit<Designer, "id" | "createdAt">) => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = ev => resolve(ev.target?.result as string);
    reader.readAsDataURL(file);
  });
}

export default function AdminModal({ designer, onClose, onSave }: AdminModalProps) {
  const [name, setName] = useState(designer?.name ?? "");
  const [profilePhoto, setProfilePhoto] = useState<string | undefined>(designer?.profilePhoto);
  const [images, setImages] = useState<GalleryImage[]>(designer?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const coverFileRef = useRef<HTMLInputElement>(null);
  const profileFileRef = useRef<HTMLInputElement>(null);

  const handleProfileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProfile(true);
    const src = await readFileAsBase64(file);
    setProfilePhoto(src);
    setUploadingProfile(false);
    e.target.value = "";
  };

  const handleCoverFilesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    const newImages: GalleryImage[] = await Promise.all(
      files.map(async file => ({
        id: crypto.randomUUID(),
        src: await readFileAsBase64(file),
        caption: file.name.replace(/\.[^.]+$/, "")
      }))
    );
    setImages(prev => [...prev, ...newImages]);
    setUploading(false);
    e.target.value = "";
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const updateCaption = (id: string, caption: string) => {
    setImages(prev => prev.map(img => img.id === id ? { ...img, caption } : img));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), profilePhoto, images });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 animate-fade-in">
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] animate-scale-in"
        style={{ boxShadow: "0 0 40px rgba(220,28,28,0.2)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[hsl(var(--border))]">
          <h2 className="text-xl font-black text-white">
            {designer ? "Edit Designer" : "Add Designer"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Profile Photo + Name */}
          <div className="flex items-center gap-5">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div
                className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#dc1c1c]/40 cursor-pointer hover:border-[#dc1c1c] transition-colors relative group/avatar"
                onClick={() => profileFileRef.current?.click()}
                title="Click to upload profile photo"
              >
                {profilePhoto ? (
                  <>
                    <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full red-gradient flex flex-col items-center justify-center gap-1">
                    {uploadingProfile ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <User className="w-6 h-6 text-white/60" />
                        <span className="text-white/50 text-[9px] text-center leading-tight">Upload Photo</span>
                      </>
                    )}
                  </div>
                )}
              </div>
              <input ref={profileFileRef} type="file" accept="image/*" className="hidden" onChange={handleProfileChange} />
              <p className="text-[hsl(var(--muted-foreground))] text-[10px] text-center mt-1">Profile</p>
            </div>

            {/* Name */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-white mb-1.5">
                Designer Name <span className="text-[#dc1c1c]">*</span>
              </label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="e.g. Ahmad Al-Rashid"
                className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] focus:border-[#dc1c1c] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg px-4 py-3 text-sm outline-none transition-colors"
              />
            </div>
          </div>

          {/* Cover Images */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-white">
                Cover Gallery <span className="text-[hsl(var(--muted-foreground))] font-normal">({images.length} images)</span>
              </label>
              <button
                type="button"
                onClick={() => coverFileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg red-gradient hover:opacity-90 text-white text-xs font-semibold transition-all disabled:opacity-50"
              >
                <Upload className="w-3.5 h-3.5" />
                {uploading ? "Processing..." : "Upload Covers"}
              </button>
            </div>
            <input
              ref={coverFileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleCoverFilesChange}
            />

            {images.length > 0 ? (
              <div className="grid grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-1">
                {images.map(img => (
                  <div key={img.id} className="relative group/thumb rounded-lg overflow-hidden bg-[hsl(var(--muted))]" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={img.src}
                      alt={img.caption || ""}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      className="absolute top-1 right-1 p-1 rounded bg-black/70 hover:bg-red-600/80 text-white opacity-0 group-hover/thumb:opacity-100 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <input
                      value={img.caption ?? ""}
                      onChange={e => updateCaption(img.id, e.target.value)}
                      placeholder="Caption"
                      className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] px-2 py-1 outline-none placeholder:text-white/40"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                onClick={() => coverFileRef.current?.click()}
                className="border-2 border-dashed border-[hsl(var(--border))] hover:border-[#dc1c1c]/50 rounded-xl p-10 text-center cursor-pointer transition-colors"
              >
                <Upload className="w-8 h-8 text-[hsl(var(--muted-foreground))] mx-auto mb-2" />
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Click to upload cover images</p>
                <p className="text-[hsl(var(--muted-foreground))] text-xs mt-0.5">Portrait orientation recommended (3:4)</p>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-[hsl(var(--border))] text-white hover:bg-[hsl(var(--muted))] font-semibold text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg red-gradient hover:opacity-90 text-white font-black text-sm transition-all"
              style={{ boxShadow: "0 0 20px rgba(220,28,28,0.3)" }}
            >
              {designer ? "Save Changes" : "Add Designer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
