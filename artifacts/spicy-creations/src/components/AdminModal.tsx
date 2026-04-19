import { useState, useRef } from "react";
import { X, Plus, Trash2, Upload, User } from "lucide-react";
import type { Designer, GalleryImage } from "../types";

interface AdminModalProps {
  designer?: Designer | null;
  onClose: () => void;
  onSave: (data: Omit<Designer, "id" | "createdAt">) => void;
}

export default function AdminModal({ designer, onClose, onSave }: AdminModalProps) {
  const [name, setName] = useState(designer?.name ?? "");
  const [nameAr, setNameAr] = useState(designer?.nameAr ?? "");
  const [bio, setBio] = useState(designer?.bio ?? "");
  const [bioAr, setBioAr] = useState(designer?.bioAr ?? "");
  const [images, setImages] = useState<GalleryImage[]>(designer?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    const readers = files.map(file => {
      return new Promise<GalleryImage>((resolve) => {
        const reader = new FileReader();
        reader.onload = ev => resolve({
          id: crypto.randomUUID(),
          src: ev.target?.result as string,
          caption: file.name.replace(/\.[^.]+$/, "")
        });
        reader.readAsDataURL(file);
      });
    });
    Promise.all(readers).then(newImages => {
      setImages(prev => [...prev, ...newImages]);
      setUploading(false);
    });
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
    if (!name.trim() || !nameAr.trim()) return;
    onSave({ name: name.trim(), nameAr: nameAr.trim(), bio, bioAr, images });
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
          <div>
            <h2 className="text-xl font-black text-white">
              {designer ? "Edit Designer" : "Add Designer"}
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] text-sm font-arabic">
              {designer ? "تعديل بيانات المصمم" : "إضافة مصمم جديد"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Names */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-1.5">
                Name (English) <span className="text-[#dc1c1c]">*</span>
              </label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="Designer Name"
                className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] focus:border-[#dc1c1c] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg px-3 py-2.5 text-sm outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-1.5 text-right">
                <span className="text-[#dc1c1c]">*</span> الاسم (عربي)
              </label>
              <input
                value={nameAr}
                onChange={e => setNameAr(e.target.value)}
                required
                placeholder="اسم المصمم"
                dir="rtl"
                className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] focus:border-[#dc1c1c] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg px-3 py-2.5 text-sm outline-none transition-colors font-arabic text-right"
              />
            </div>
          </div>

          {/* Bios */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-1.5">Bio (English)</label>
              <textarea
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder="Short bio..."
                rows={3}
                className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] focus:border-[#dc1c1c] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg px-3 py-2.5 text-sm outline-none transition-colors resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-1.5 text-right">السيرة الذاتية</label>
              <textarea
                value={bioAr}
                onChange={e => setBioAr(e.target.value)}
                placeholder="نبذة مختصرة..."
                rows={3}
                dir="rtl"
                className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] focus:border-[#dc1c1c] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg px-3 py-2.5 text-sm outline-none transition-colors resize-none font-arabic text-right"
              />
            </div>
          </div>

          {/* Images */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-white">
                Gallery Images ({images.length})
              </label>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg red-gradient hover:opacity-90 text-white text-xs font-semibold transition-all"
              >
                <Upload className="w-3.5 h-3.5" />
                {uploading ? "Processing..." : "Upload Images"}
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />

            {images.length > 0 ? (
              <div className="grid grid-cols-3 gap-3 max-h-72 overflow-y-auto">
                {images.map(img => (
                  <div key={img.id} className="relative group/thumb rounded-lg overflow-hidden bg-[hsl(var(--muted))]">
                    <img
                      src={img.src}
                      alt={img.caption || ""}
                      className="w-full h-24 object-cover"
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
                      className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs px-2 py-1 outline-none placeholder:text-white/40"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-[hsl(var(--border))] hover:border-[#dc1c1c]/50 rounded-xl p-8 text-center cursor-pointer transition-colors"
              >
                <Upload className="w-8 h-8 text-[hsl(var(--muted-foreground))] mx-auto mb-2" />
                <p className="text-[hsl(var(--muted-foreground))] text-sm">Click to upload images</p>
                <p className="text-[hsl(var(--muted-foreground))] text-xs mt-1 font-arabic">انقر لرفع الصور</p>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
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
