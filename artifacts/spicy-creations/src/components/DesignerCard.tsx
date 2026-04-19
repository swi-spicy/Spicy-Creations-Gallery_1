import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Edit2, Trash2, Plus } from "lucide-react";
import type { Designer, GalleryImage } from "../types";

interface DesignerCardProps {
  designer: Designer;
  isAdmin: boolean;
  onImageClick: (images: GalleryImage[], index: number) => void;
  onEdit: (designer: Designer) => void;
  onDelete: (id: string) => void;
}

export default function DesignerCard({ designer, isAdmin, onImageClick, onEdit, onDelete }: DesignerCardProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 10);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <div className="mb-16 animate-fade-in-up">
      {/* Designer Header */}
      <div className="flex items-start justify-between mb-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full red-gradient flex items-center justify-center flex-shrink-0 shadow-lg"
            style={{ boxShadow: "0 0 20px rgba(220,28,28,0.4)" }}>
            <span className="text-white font-black text-lg font-arabic">
              {designer.nameAr.charAt(0)}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-black text-white tracking-tight">{designer.name}</h2>
            <p className="text-[#dc1c1c] font-arabic font-bold text-base">{designer.nameAr}</p>
            {designer.bio && (
              <p className="text-[hsl(var(--muted-foreground))] text-sm mt-1 max-w-md">{designer.bio}</p>
            )}
          </div>
        </div>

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
                if (confirm(`Delete ${designer.name}?`)) onDelete(designer.id);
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
      <div className="relative group">
        {/* Scroll Left */}
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/70 hover:bg-[#dc1c1c]/70 text-white transition-all shadow-lg opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Scroll Right */}
        {showRight && designer.images.length > 3 && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/70 hover:bg-[#dc1c1c]/70 text-white transition-all shadow-lg opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Left Fade */}
        {showLeft && (
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[hsl(var(--background))] to-transparent z-[5] pointer-events-none" />
        )}

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-3 overflow-x-auto scrollbar-hide gallery-scroll px-4 sm:px-6 lg:px-8 pb-2"
        >
          {designer.images.map((img, idx) => (
            <div
              key={img.id}
              className="gallery-item flex-shrink-0 w-60 h-44 sm:w-72 sm:h-52 rounded-xl overflow-hidden cursor-pointer relative group/img card-glow transition-all duration-300"
              onClick={() => onImageClick(designer.images, idx)}
            >
              <img
                src={img.src}
                alt={img.caption || ""}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
              {img.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover/img:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-medium">{img.caption}</p>
                </div>
              )}
              {/* Red accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#dc1c1c] transform scale-x-0 group-hover/img:scale-x-100 transition-transform duration-300" />
            </div>
          ))}

          {/* Add Image button (admin) */}
          {isAdmin && (
            <div
              className="gallery-item flex-shrink-0 w-60 h-44 sm:w-72 sm:h-52 rounded-xl border-2 border-dashed border-[hsl(var(--border))] hover:border-[#dc1c1c]/60 flex items-center justify-center cursor-pointer group/add transition-all duration-200"
              onClick={() => onEdit(designer)}
            >
              <div className="text-center">
                <Plus className="w-8 h-8 text-[hsl(var(--muted-foreground))] group-hover/add:text-[#dc1c1c] mx-auto mb-2 transition-colors" />
                <span className="text-[hsl(var(--muted-foreground))] group-hover/add:text-[#dc1c1c] text-sm transition-colors">Add Image</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[hsl(var(--background))] to-transparent z-[5] pointer-events-none" />
      </div>

      {/* Divider */}
      <div className="mt-10 mx-4 sm:mx-6 lg:mx-8 h-px bg-gradient-to-r from-transparent via-[#dc1c1c]/20 to-transparent" />
    </div>
  );
}
