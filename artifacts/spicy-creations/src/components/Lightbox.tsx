import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";
import type { GalleryImage } from "../types";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNavigate?: (index: number) => void;
}

function downloadImage(src: string, caption?: string) {
  const filename = (caption || "image").replace(/[^a-z0-9]/gi, "_") + ".jpg";
  if (src.startsWith("data:")) {
    const a = document.createElement("a");
    a.href = src;
    a.download = filename;
    a.click();
  } else {
    fetch(src)
      .then(r => r.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      })
      .catch(() => {
        window.open(src, "_blank");
      });
  }
}

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext, onNavigate }: LightboxProps) {
  const image = images[currentIndex];

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") onPrev();
    if (e.key === "ArrowRight") onNext();
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/96 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 z-20" onClick={e => e.stopPropagation()}>
        <div className="text-white/50 text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>

        <div className="flex items-center gap-2">
          {/* Download button */}
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#dc1c1c]/60 text-white text-xs font-semibold transition-all backdrop-blur-sm"
            onClick={() => downloadImage(image.src, image.caption)}
          >
            <Download className="w-3.5 h-3.5" />
            Save
          </button>

          {/* Close */}
          <button
            className="p-2 rounded-lg bg-white/10 hover:bg-[#dc1c1c]/50 text-white transition-all"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Prev */}
      {images.length > 1 && (
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[#dc1c1c]/40 text-white transition-all z-10"
          onClick={e => { e.stopPropagation(); onPrev(); }}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-w-[88vw] max-h-[82vh] animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.caption || "Gallery image"}
          className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl"
          style={{ boxShadow: "0 0 80px rgba(220,28,28,0.18)" }}
        />
        {image.caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-xl">
            <p className="text-white text-sm font-medium text-center">{image.caption}</p>
          </div>
        )}

        {/* Download overlay on image */}
        <button
          className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-[#dc1c1c]/70 text-white transition-all backdrop-blur-sm opacity-0 hover:opacity-100 group"
          onClick={e => { e.stopPropagation(); downloadImage(image.src, image.caption); }}
          title="Save to device"
          style={{ opacity: undefined }}
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[#dc1c1c]/40 text-white transition-all z-10"
          onClick={e => { e.stopPropagation(); onNext(); }}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-[80vw] overflow-x-auto scrollbar-hide px-2" onClick={e => e.stopPropagation()}>
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={e => { e.stopPropagation(); onNavigate?.(i); }}
              className={`flex-shrink-0 rounded overflow-hidden border-2 transition-all ${
                i === currentIndex ? "border-[#dc1c1c]" : "border-transparent opacity-40 hover:opacity-70"
              }`}
              style={{ width: "44px", height: "58px" }}
            >
              <img src={img.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
