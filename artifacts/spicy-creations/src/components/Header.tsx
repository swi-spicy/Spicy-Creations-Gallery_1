import { Search, Lock, Unlock } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onLogoClick: () => void;
  isAdmin: boolean;
  onAdminClick?: () => void;
}

export default function Header({ searchQuery, onSearchChange, onLogoClick, isAdmin, onAdminClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/0.95)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer select-none group"
            onDoubleClick={onLogoClick}
            title="Double-click to access admin"
          >
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white group-hover:text-[#dc1c1c] transition-colors duration-200">
                SPICY CREATIONS
              </span>
              <span className="text-xs font-arabic text-[#dc1c1c] tracking-wide font-bold leading-tight">
                إبداعات سبايسي
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] w-4 h-4 pointer-events-none" />
            <input
              type="search"
              placeholder="Search designers... / ابحث عن مصمم"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              className="w-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] text-white placeholder:text-[hsl(var(--muted-foreground))] rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-[#dc1c1c] focus:ring-1 focus:ring-[#dc1c1c] transition-all"
            />
          </div>

          {/* Admin indicator */}
          {isAdmin && (
            <button
              onClick={onAdminClick}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#dc1c1c]/10 border border-[#dc1c1c]/30 text-[#dc1c1c] text-xs font-semibold hover:bg-[#dc1c1c]/20 transition-all"
            >
              <Unlock className="w-3.5 h-3.5" />
              Admin
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
