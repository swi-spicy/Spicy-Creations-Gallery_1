import { Search, Plus } from "lucide-react";

interface EmptyStateProps {
  isSearch?: boolean;
  isAdmin?: boolean;
  onAddDesigner?: () => void;
}

export default function EmptyState({ isSearch, isAdmin, onAddDesigner }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <div className="w-20 h-20 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center mb-6">
        {isSearch
          ? <Search className="w-9 h-9 text-[hsl(var(--muted-foreground))]" />
          : <Plus className="w-9 h-9 text-[hsl(var(--muted-foreground))]" />
        }
      </div>
      {isSearch ? (
        <>
          <h3 className="text-xl font-black text-white mb-2">No results found</h3>
          <p className="text-[hsl(var(--muted-foreground))] text-sm font-arabic">لم يتم العثور على نتائج</p>
        </>
      ) : (
        <>
          <h3 className="text-xl font-black text-white mb-2">No designers yet</h3>
          <p className="text-[hsl(var(--muted-foreground))] text-sm mb-6 font-arabic">لا يوجد مصممون حتى الآن</p>
          {isAdmin && onAddDesigner && (
            <button
              onClick={onAddDesigner}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl red-gradient text-white font-bold hover:opacity-90 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add First Designer
            </button>
          )}
        </>
      )}
    </div>
  );
}
