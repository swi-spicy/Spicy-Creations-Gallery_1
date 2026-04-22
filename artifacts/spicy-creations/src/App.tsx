import { useState, useMemo } from "react";
import { Plus, X } from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import DesignerCard from "./components/DesignerCard";
import Lightbox from "./components/Lightbox";
import AdminModal from "./components/AdminModal";
import PasskeyModal from "./components/PasskeyModal";
import EmptyState from "./components/EmptyState";
import { useDesigners } from "./hooks/useStorage";
import type { Designer, GalleryImage } from "./types";

export default function App() {
  const { designers, loaded, addDesigner, updateDesigner, deleteDesigner, deleteImage } = useDesigners();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDesignerId, setFilterDesignerId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPasskey, setShowPasskey] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [editingDesigner, setEditingDesigner] = useState<Designer | null>(null);

  const [lightboxImages, setLightboxImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredDesigner = useMemo(
    () => designers.find(d => d.id === filterDesignerId) ?? null,
    [designers, filterDesignerId]
  );

  const visibleDesigners = useMemo(() => {
    let result = designers;
    if (filterDesignerId) {
      result = result.filter(d => d.id === filterDesignerId);
    }
    const q = searchQuery.toLowerCase().trim();
    if (q) {
      result = result.filter(d => d.name.toLowerCase().includes(q));
    }
    return result;
  }, [designers, searchQuery, filterDesignerId]);

  const handleLogoDoubleClick = () => {
    if (isAdmin) return;
    setShowPasskey(true);
  };

  const handleEditDesigner = (designer: Designer) => {
    setEditingDesigner(designer);
    setShowAdminModal(true);
  };

  const handleSaveDesigner = (data: Omit<Designer, "id" | "createdAt">) => {
    if (editingDesigner) {
      updateDesigner(editingDesigner.id, data);
    } else {
      addDesigner(data);
    }
    setEditingDesigner(null);
  };

  const handleSelectDesigner = (id: string) => {
    setFilterDesignerId(prev => (prev === id ? null : id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShowAll = () => {
    setFilterDesignerId(null);
    setSearchQuery("");
  };

  const openLightbox = (images: GalleryImage[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxImages([]);

  const showHero = !searchQuery && !filterDesignerId;

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onLogoClick={handleLogoDoubleClick}
        isAdmin={isAdmin}
        onAdminClick={() => setIsAdmin(false)}
      />

      <main>
        {showHero && <HeroSection />}

        {/* Admin toolbar */}
        {isAdmin && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 mt-6">
            <div className="flex items-center justify-between p-4 rounded-xl border border-[#dc1c1c]/30 bg-[#dc1c1c]/5">
              <div>
                <p className="text-[#dc1c1c] font-black text-sm">Admin Mode Active</p>
                <p className="text-[hsl(var(--muted-foreground))] text-xs mt-0.5">
                  Add, edit, delete designers and covers. Long-press any cover to delete.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingDesigner(null);
                  setShowAdminModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg red-gradient text-white text-sm font-black hover:opacity-90 transition-all flex-shrink-0 ml-4"
                style={{ boxShadow: "0 0 15px rgba(220,28,28,0.3)" }}
              >
                <Plus className="w-4 h-4" />
                Add Designer
              </button>
            </div>
          </div>
        )}

        {/* Active filter banner */}
        {(filterDesignerId || searchQuery) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 mt-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="h-6 w-1 bg-[#dc1c1c] rounded-full" />
                {filteredDesigner && (
                  <h2 className="text-2xl font-black text-white">
                    Covers by <span className="text-[#dc1c1c]">{filteredDesigner.name}</span>
                  </h2>
                )}
                {searchQuery && !filteredDesigner && (
                  <h2 className="text-2xl font-black text-white">
                    Results for "{searchQuery}"
                  </h2>
                )}
                {searchQuery && filteredDesigner && (
                  <span className="text-[hsl(var(--muted-foreground))] text-sm">
                    matching "{searchQuery}"
                  </span>
                )}
                <span className="text-[hsl(var(--muted-foreground))] text-sm">
                  ({visibleDesigners.length} found)
                </span>
              </div>
              <button
                onClick={handleShowAll}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#dc1c1c]/40 hover:border-[#dc1c1c] hover:bg-[#dc1c1c]/10 text-white text-sm font-bold transition-all"
              >
                <X className="w-3.5 h-3.5" />
                Show All
              </button>
            </div>
          </div>
        )}

        {/* Designers list */}
        {!loaded ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-full shimmer" />
                  <div className="h-5 w-36 rounded shimmer" />
                </div>
                <div className="flex gap-3 overflow-hidden">
                  {[1, 2, 3, 4, 5].map(j => (
                    <div key={j} className="flex-shrink-0 rounded-xl shimmer" style={{ width: "160px", aspectRatio: "3/4" }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : visibleDesigners.length === 0 ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <EmptyState
              isSearch={!!searchQuery || !!filterDesignerId}
              isAdmin={isAdmin}
              onAddDesigner={() => {
                setEditingDesigner(null);
                setShowAdminModal(true);
              }}
            />
          </div>
        ) : (
          visibleDesigners.map(designer => (
            <DesignerCard
              key={designer.id}
              designer={designer}
              isAdmin={isAdmin}
              onImageClick={openLightbox}
              onEdit={handleEditDesigner}
              onDelete={deleteDesigner}
              onDeleteImage={deleteImage}
              onSelectDesigner={handleSelectDesigner}
            />
          ))
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-[hsl(var(--border))] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[hsl(var(--muted-foreground))] text-sm">
            SPICY CREATIONS — <span className="font-arabic text-[#dc1c1c]">إبداعات سبايسي</span>
          </p>
          <p className="text-[hsl(var(--muted-foreground))] text-xs mt-1">
            A Digital Museum for Creative Minds
          </p>
        </div>
      </footer>

      {showPasskey && (
        <PasskeyModal
          onSuccess={() => setIsAdmin(true)}
          onClose={() => setShowPasskey(false)}
        />
      )}

      {showAdminModal && (
        <AdminModal
          designer={editingDesigner}
          onClose={() => {
            setShowAdminModal(false);
            setEditingDesigner(null);
          }}
          onSave={handleSaveDesigner}
        />
      )}

      {lightboxImages.length > 0 && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={() => setLightboxIndex(i => (i - 1 + lightboxImages.length) % lightboxImages.length)}
          onNext={() => setLightboxIndex(i => (i + 1) % lightboxImages.length)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
