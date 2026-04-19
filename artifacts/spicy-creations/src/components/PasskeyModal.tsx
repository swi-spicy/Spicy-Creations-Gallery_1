import { useState, useRef, useEffect } from "react";
import { Lock, X, Eye, EyeOff } from "lucide-react";

const PASSKEY = "سبايسي داعس الكل";

interface PasskeyModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

export default function PasskeyModal({ onSuccess, onClose }: PasskeyModalProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value === PASSKEY) {
      onSuccess();
      onClose();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setValue("");
    }
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/90 animate-fade-in">
      <div
        className={`w-full max-w-sm rounded-2xl border bg-[hsl(var(--card))] animate-scale-in transition-all ${
          shake ? "border-red-500 animate-bounce" : "border-[hsl(var(--border))]"
        }`}
        style={{ boxShadow: "0 0 60px rgba(220,28,28,0.3)" }}
      >
        <div className="p-8">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full red-gradient flex items-center justify-center mx-auto mb-6 animate-pulse-red">
            <Lock className="w-7 h-7 text-white" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-black text-white text-center mb-1">Admin Access</h2>
          <p className="text-[hsl(var(--muted-foreground))] text-center text-sm mb-6 font-arabic">
            أدخل المفتاح السري للوصول
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                ref={inputRef}
                type={showPass ? "text" : "password"}
                value={value}
                onChange={e => { setValue(e.target.value); setError(false); }}
                placeholder="Secret Passkey..."
                dir="rtl"
                className={`w-full bg-[hsl(var(--muted))] border rounded-xl px-4 py-3 pr-12 text-white placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-all font-arabic text-right ${
                  error
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-[hsl(var(--border))] focus:border-[#dc1c1c] focus:ring-1 focus:ring-[#dc1c1c]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-white transition-colors"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center font-arabic animate-fade-in">
                مفتاح خاطئ — Invalid passkey
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl red-gradient hover:opacity-90 text-white font-black text-base transition-all"
              style={{ boxShadow: "0 0 20px rgba(220,28,28,0.4)" }}
            >
              Unlock / فتح
            </button>
          </form>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
