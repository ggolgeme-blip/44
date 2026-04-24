import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ChevronLeft, ChevronRight, Youtube as YoutubeIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface Video {
  videoId: string;
  title: string;
  published: string;
  author: string;
  channelHandle: string;
}

const CACHE_TTL = 30 * 60 * 1000;

async function fetchChannelVideos(handle: string, max = 15): Promise<Video[]> {
  const cacheKey = `yt_${handle}_v3`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { ts, videos } = JSON.parse(cached);
      if (Date.now() - ts < CACHE_TTL && Array.isArray(videos)) return videos;
    }
  } catch {}

  const cleanHandle = handle.startsWith("@") ? handle.slice(1) : handle;
  const r = await fetch(
    `${import.meta.env.BASE_URL}api/youtube/channel/${encodeURIComponent(cleanHandle)}?max=${max}`
  );
  if (!r.ok) throw new Error(`api ${r.status}`);
  const data = await r.json();
  const videos: Video[] = (data.videos || []).map(
    (v: Omit<Video, "channelHandle">) => ({ ...v, channelHandle: handle })
  );

  try {
    localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), videos }));
  } catch {}
  return videos;
}

function VideoCard({
  video,
  onPlay,
}: {
  video: Video;
  onPlay: (v: Video) => void;
}) {
  const thumb = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
  const thumbHi = `https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`;
  const [hiOk, setHiOk] = useState(false);

  return (
    <button
      onClick={() => onPlay(video)}
      className="group relative flex-shrink-0 w-[260px] md:w-[300px] snap-start rounded-2xl overflow-hidden border border-border/50 bg-card/60 hover:border-primary/40 transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] text-left"
      data-testid={`video-card-${video.videoId}`}
    >
      <div className="relative aspect-video bg-black overflow-hidden">
        <img
          src={thumb}
          alt={video.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          loading="lazy"
        />
        <img
          src={thumbHi}
          alt=""
          aria-hidden
          onLoad={() => setHiOk(true)}
          onError={() => setHiOk(false)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-out group-hover:scale-110 ${hiOk ? "opacity-0 group-hover:opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-red-600/95 flex items-center justify-center shadow-2xl">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>
      </div>
      <div className="p-3 space-y-1">
        <p className="text-sm font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {video.title}
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <YoutubeIcon className="w-3 h-3 text-red-500" />
          {video.author}
        </p>
      </div>
    </button>
  );
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-4xl aspect-video"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
          title={video.title}
          className="absolute inset-0 w-full h-full rounded-xl shadow-2xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </motion.div>
    </motion.div>
  );
}

const CHANNELS = ["@Wireon-su", "@Lamina_kk"];

export default function YouTubeSection() {
  const { t } = useI18n();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [modalVideo, setModalVideo] = useState<Video | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(CHANNELS.map((h) => fetchChannelVideos(h, 12))).then(
      (results) => {
        if (cancelled) return;
        const all: Video[] = [];
        let anyOk = false;
        for (const r of results) {
          if (r.status === "fulfilled") {
            anyOk = true;
            all.push(...r.value);
          }
        }
        if (!anyOk) {
          setError(true);
        } else {
          all.sort((a, b) => (b.published > a.published ? 1 : -1));
          setVideos(all);
        }
        setLoading(false);
      }
    );
    return () => { cancelled = true; };
  }, []);

  function scrollBy(dir: 1 | -1) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  }

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-5 px-1">
        <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
          <YoutubeIcon className="w-5 h-5 text-red-500" />
          {t.team.content_label}
        </h2>
        {videos.length > 3 && (
          <div className="flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              className="p-2 rounded-full bg-secondary hover:bg-primary/20 transition-colors"
              aria-label="Scroll left"
              data-testid="yt-scroll-left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              className="p-2 rounded-full bg-secondary hover:bg-primary/20 transition-colors"
              aria-label="Scroll right"
              data-testid="yt-scroll-right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[260px] md:w-[300px] aspect-video rounded-2xl bg-secondary/40 animate-pulse"
            />
          ))}
        </div>
      ) : error || !videos.length ? (
        <div className="text-center text-sm text-muted-foreground py-6 border border-dashed border-border/40 rounded-2xl">
          {t.team.content_error}
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 -mx-2 px-2 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
          dir="rtl"
        >
          <div className="flex gap-4" dir="ltr">
            {videos.map((v) => (
              <VideoCard key={v.videoId} video={v} onPlay={setModalVideo} />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {modalVideo && (
          <VideoModal video={modalVideo} onClose={() => setModalVideo(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
