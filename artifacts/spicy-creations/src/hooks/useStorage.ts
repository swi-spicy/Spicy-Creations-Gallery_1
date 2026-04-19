import { useState, useEffect, useCallback } from "react";
import type { Designer } from "../types";

const STORAGE_KEY = "spicy_creations_designers";

const DEFAULT_DATA: Designer[] = [
  {
    id: "1",
    name: "Ahmad Al-Rashid",
    nameAr: "أحمد الراشد",
    bio: "Digital artist specializing in abstract motion design and visual identity.",
    bioAr: "فنان رقمي متخصص في تصميم الحركة التجريدية والهوية البصرية.",
    images: [
      {
        id: "img1",
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
        caption: "Abstract Synthesis"
      },
      {
        id: "img2",
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        caption: "Neon Dreamscape"
      },
      {
        id: "img3",
        src: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80",
        caption: "Dark Matter"
      },
      {
        id: "img4",
        src: "https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=800&q=80",
        caption: "Geometric Storm"
      }
    ],
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: "2",
    name: "Layla Hassan",
    nameAr: "ليلى حسان",
    bio: "Brand designer and illustrator with a passion for typography and cultural art.",
    bioAr: "مصممة هوية بصرية ورسامة توضيحية مع شغف بالطباعة والفن الثقافي.",
    images: [
      {
        id: "img5",
        src: "https://images.unsplash.com/photo-1558618047-3d5e5b8a2e5f?w=800&q=80",
        caption: "Type Study"
      },
      {
        id: "img6",
        src: "https://images.unsplash.com/photo-1573455494060-c5595004fb6c?w=800&q=80",
        caption: "Vibrant Chaos"
      },
      {
        id: "img7",
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80",
        caption: "Fluid Forms"
      },
      {
        id: "img8",
        src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",
        caption: "Digital Canvas"
      },
      {
        id: "img9",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
        caption: "Portrait Study"
      }
    ],
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: "3",
    name: "Omar Khalid",
    nameAr: "عمر خالد",
    bio: "3D artist and creative director pushing the limits of digital sculpture.",
    bioAr: "فنان ثلاثي الأبعاد ومدير إبداعي يدفع حدود النحت الرقمي.",
    images: [
      {
        id: "img10",
        src: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800&q=80",
        caption: "Volume I"
      },
      {
        id: "img11",
        src: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&q=80",
        caption: "Structure"
      },
      {
        id: "img12",
        src: "https://images.unsplash.com/photo-1581790061985-43c87bab97e3?w=800&q=80",
        caption: "Render Study"
      }
    ],
    createdAt: Date.now() - 86400000 * 1
  }
];

export function useDesigners() {
  const [designers, setDesigners] = useState<Designer[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setDesigners(JSON.parse(raw));
      } catch {
        setDesigners(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      }
    } else {
      setDesigners(DEFAULT_DATA);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    }
    setLoaded(true);
  }, []);

  const save = useCallback((data: Designer[]) => {
    setDesigners(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const addDesigner = useCallback((designer: Omit<Designer, "id" | "createdAt">) => {
    setDesigners(prev => {
      const updated = [
        ...prev,
        { ...designer, id: crypto.randomUUID(), createdAt: Date.now() }
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateDesigner = useCallback((id: string, changes: Partial<Designer>) => {
    setDesigners(prev => {
      const updated = prev.map(d => d.id === id ? { ...d, ...changes } : d);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteDesigner = useCallback((id: string) => {
    setDesigners(prev => {
      const updated = prev.filter(d => d.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { designers, loaded, addDesigner, updateDesigner, deleteDesigner, save };
}
