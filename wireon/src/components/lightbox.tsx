import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImg {
  src: string;
  alt?: string;
  caption?: string;
}

interface LightboxCtxValue {
  open: (images: LightboxImg[], index: number) => void;
}

const LightboxCtx = createContext<LightboxCtxValue | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxCtx);
  if (!ctx) throw new Error("useLightbox must be used inside LightboxProvider");
  return ctx;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ images: LightboxImg[]; idx: number } | null>(null);

  const open = useCallback((images: LightboxImg[], index: number) => {
    if (!images.length) return;
    setState({ images, idx: Math.max(0, Math.min(index, images.length - 1)) });
  }, []);

  const close = useCallback(() => setState(null), []);

  const next = useCallback(() => {
    setState((s) => (s ? { ...s, idx: (s.idx + 1) % s.images.length } : s));
  }, []);

  const prev = useCallback(() => {
    setState((s) => (s ? { ...s, idx: (s.idx - 1 + s.images.length) % s.images.length } : s));
  }, []);

  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [state, close, next, prev]);

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center"
            onClick={close}
          >
            <button
              onClick={(e) => { e.stopPropagation(); close(); }}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close"
              data-testid="lightbox-close"
            >
              <X className="w-6 h-6" />
            </button>

            {state.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Previous"
                  data-testid="lightbox-prev"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Next"
                  data-testid="lightbox-next"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              </>
            )}

            <motion.div
              key={state.idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-[92vw] max-h-[88vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={state.images[state.idx].src}
                alt={state.images[state.idx].alt || ""}
                className="max-w-[92vw] max-h-[78vh] object-contain rounded-lg shadow-2xl"
              />
              {state.images[state.idx].caption && (
                <p className="text-white/80 text-sm mt-3 text-center max-w-2xl px-4">
                  {state.images[state.idx].caption}
                </p>
              )}
              {state.images.length > 1 && (
                <p className="text-white/50 text-xs mt-2 font-mono">
                  {state.idx + 1} / {state.images.length}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  );
}
