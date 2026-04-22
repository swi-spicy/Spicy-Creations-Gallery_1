import { useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Edit2, Trash2, Plus, Download, Filter } from "lucide-react";
import type { Designer, GalleryImage } from "../types";

interface DesignerCardProps {
  designer: Designer;
  isAdmin: boolean;
  onImageClick: (images: GalleryImage[], index: number) => void;
  onEdit: (designer: Designer) => void;
  onDelete: (id: string) => void;
  onDeleteImage: (designerId: string, imageId: string) => void;
  onSelectDesigner: (id: string) => void;
}

function downloadImage(src: string) {
  const filename = "spicy_creations_" + Date.now() + ".jpg";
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

interface GalleryItemProps {
  img: GalleryImage;
  isAdmin: boolean;
  onImageClick: () => void;
  onDeleteImage: () => void;
}

function GalleryItem({ img, isAdmin, onImageClick, onDeleteImage }: GalleryItemProps) {
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pressing, setPressing] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const didLongPress = useRef(false);

  const startLongPress = useCallback(() => {
    if (!isAdmin) return;
    didLongPress.current = false;
    setPressing(true);
    setProgress(0);
    const start = Date.now();
    progressInterval.current = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(elapsed / 1500, 1));
    }, 30);
    longPressTimer.current = setTimeout(() => {
      didLongPress.current = true;
      setPressing(false);
      setProgress(0);
      if (progressInterval.current) clearInterval(progressInterval.current);
      if (confirm("Delete this image?")) {
        onDeleteImage();
      }
    }, 1500);
  }, [isAdmin, onDeleteImage]);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    if (progressInterval.current) clearInterval(progressInterval.current);
    setPressing(false);
    setProgress(0);
  }, []);

  const handleClick = useCallback(() => {
    if (!didLongPress.current) {
      onImageClick();
    }
    didLongPress.current = false;
  }, [onImageClick]);

  return (
    <div
      className="gallery-item flex-shrink-0 relative group/img rounded-xl overflow-hidden cursor-pointer card-glow transition-all duration-300 select-none"
      style={{ width: "160px", aspectRatio: "3/4" }}
      onClick={handleClick}
      onMouseDown={startLongPress}
      onMouseUp={cancelLongPress}
      onMouseLeave={cancelLongPress}
      onTouchStart={startLongPress}
      onTouchEnd={cancelLongPress}
      onTouchCancel={cancelLongPress}
      onContextMenu={isAdmin ? (e) => e.preventDefault() : undefined}
    >
      <img
        src={img.src}
        alt=""
        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110 pointer-events-none"
        loading="lazy"
        draggable={false}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />

      {/* Red top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#dc1c1c] transform scale-x-0 group-hover/img:scale-x-100 transition-transform duration-300" />

      {/* Download button */}
      <button
        className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-[#dc1c1c]/80 text-white opacity-0 group-hover/img:opacity-100 transition-all z-10 backdrop-blur-sm"
        onClick={e => {
          e.stopPropagation();
          downloadImage(img.src);
        }}
        onMouseDown={e => e.stopPropagation()}
        onTouchStart={e => e.stopPropagation()}
        title="Save to device"
      >
        <Download className="w-3.5 h-3.5" />
      </button>

      {/* Admin delete button */}
      {isAdmin && (
        <button
          className="absolute top-2 left-2 p-1.5 rounded-lg bg-black/60 hover:bg-red-600/90 text-white opacity-0 group-hover/img:opacity-100 transition-all z-10 backdrop-blur-sm"
          onClick={e => {
            e.stopPropagation();
            if (confirm("Delete this image?")) onDeleteImage();
          }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          title="Delete image"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Long-press progress ring (admin only) */}
      {isAdmin && pressing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-14 h-14">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
              <circle
                cx="28" cy="28" r="24"
                fill="none"
                stroke="#dc1c1c"
                strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - progress)}`}
                strokeLinecap="round"
              />
            </svg>
            <Trash2 className="absolute inset-0 m-auto w-5 h-5 text-white" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function DesignerCard({ designer, isAdmin, onImageClick, onEdit, onDelete, onDeleteImage, onSelectDesigner }: DesignerCardProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 10);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const initials = designer.name
    .split(" ")
    .map(w => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mb-14 animate-fade-in-up">
      {/* Designer Header */}
      <div className="flex items-center justify-between mb-5 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onSelectDesigner(designer.id)}
          className="flex items-center gap-3 group/name text-left"
          title={`Show only ${designer.name}'s covers`}
        >
          {/* Profile Photo */}
          <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#dc1c1c]/40 group-hover/name:border-[#dc1c1c] transition-colors"
            style={{ boxShadow: "0 0 14px rgba(220,28,28,0.3)" }}>
            {designer.profilePhoto ? (
              <img src={designer.profilePhoto} alt={designer.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full red-gradient flex items-center justify-center">
                <span className="text-white font-black text-sm tracking-wide">{initials}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <h2 className="text-lg font-black text-white tracking-tight group-hover/name:text-[#dc1c1c] transition-colors">
              {designer.name}
            </h2>
            <Filter className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] opacity-0 group-hover/name:opacity-100 group-hover/name:text-[#dc1c1c] transition-all" />
          </div>
        </button>

        {/* Admin Actions */}
        {isAdmin && (
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => onEdit(designer)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(var(--muted))] hover:bg-[#dc1c1c]/20 border border-[hsl(var(--border))] hover:border-[#dc1c1c]/50 text-white text-xs font-medium transition-all"
            >
              <Edit2 className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete ${designer.name} and all their work?`)) onDelete(designer.id);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(var(--muted))] hover:bg-red-900/30 border border-[hsl(var(--border))] hover:border-red-700/50 text-white text-xs font-medium transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Gallery */}
      <div className="relative group/gallery">
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/70 hover:bg-[#dc1c1c]/70 text-white transition-all shadow-lg opacity-0 group-hover/gallery:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {showRight && designer.images.length > 3 && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/70 hover:bg-[#dc1c1c]/70 text-white transition-all shadow-lg opacity-0 group-hover/gallery:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {showLeft && (
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[hsl(var(--background))] to-transparent z-[5] pointer-events-none" />
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-3 overflow-x-auto scrollbar-hide gallery-scroll px-4 sm:px-6 lg:px-8 pb-2"
        >
          {designer.images.map((img, idx) => (
            <GalleryItem
              key={img.id}
              img={img}
              isAdmin={isAdmin}
              onImageClick={() => onImageClick(designer.images, idx)}
              onDeleteImage={() => onDeleteImage(designer.id, img.id)}
            />
          ))}

          {isAdmin && (
            <div
              className="gallery-item flex-shrink-0 rounded-xl border-2 border-dashed border-[hsl(var(--border))] hover:border-[#dc1c1c]/60 flex flex-col items-center justify-center cursor-pointer group/add transition-all duration-200"
              style={{ width: "160px", aspectRatio: "3/4" }}
              onClick={() => onEdit(designer)}
            >
              <Plus className="w-7 h-7 text-[hsl(var(--muted-foreground))] group-hover/add:text-[#dc1c1c] mb-2 transition-colors" />
              <span className="text-[hsl(var(--muted-foreground))] group-hover/add:text-[#dc1c1c] text-xs transition-colors text-center px-2">
                Add Cover
              </span>
            </div>
          )}
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[hsl(var(--background))] to-transparent z-[5] pointer-events-none" />
      </div>

      {/* Divider */}
      <div className="mt-10 mx-4 sm:mx-6 lg:mx-8 h-px bg-gradient-to-r from-transparent via-[#dc1c1c]/20 to-transparent" />
    </div>
  );
}
