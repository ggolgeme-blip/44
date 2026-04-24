import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquare, Send, Clock, Search, ArrowDownNarrowWide, ArrowUpNarrowWide, Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

const COOLDOWN_KEY = "wireon_last_review";
const COOLDOWN_DAYS = 32;
const COOLDOWN_MS = COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
const API_BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "") + "/api";

interface Review {
  id: string;
  nick: string;
  rating: number;
  text: string;
  date: number;
}

type SortMode = "new" | "old" | "high" | "low";

function StarRating({ value, onChange, readonly, size = "md" }: { value: number; onChange?: (v: number) => void; readonly?: boolean; size?: "sm" | "md" }) {
  const [hovered, setHovered] = useState(0);
  const dim = size === "sm" ? "w-4 h-4" : "w-6 h-6";
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          className={`transition-transform ${!readonly ? "hover:scale-110 cursor-pointer" : "cursor-default"}`}
        >
          <Star className={`${dim} transition-colors ${(hovered || value) >= star ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"}`} />
        </button>
      ))}
    </div>
  );
}

export default function Reviews() {
  const { t, lang } = useI18n();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [nick, setNick] = useState("");
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastReview, setLastReview] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("new");

  const localeMap: Record<string, string> = { ru: "ru-RU", en: "en-US", zh: "zh-CN", uk: "uk-UA" };
  const locale = localeMap[lang] || "en-US";

  function formatDate(ts: number) {
    return new Date(ts).toLocaleDateString(locale, { day: "2-digit", month: "long", year: "numeric" });
  }

  function timeUntilNext(lastTs: number): string {
    const diff = lastTs + COOLDOWN_MS - Date.now();
    if (diff <= 0) return "";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days > 0) return `${days} ${t.reviews.days_short} ${hours} ${t.reviews.hours_short}`;
    return `${hours} ${t.reviews.hours_short}`;
  }

  async function loadReviews() {
    try {
      const r = await fetch(`${API_BASE}/reviews`, { cache: "no-store" });
      if (!r.ok) throw new Error("http " + r.status);
      const data = await r.json();
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      setLoadError(null);
    } catch (e) {
      setLoadError(String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReviews();
    try {
      const last = localStorage.getItem(COOLDOWN_KEY);
      setLastReview(last ? Number(last) : null);
    } catch {}
    const id = window.setInterval(loadReviews, 15000);
    return () => window.clearInterval(id);
  }, []);

  const canSubmit = !lastReview || Date.now() - lastReview >= COOLDOWN_MS;
  const cooldownLeft = lastReview ? timeUntilNext(lastReview) : "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!nick.trim()) errs.nick = t.reviews.err_nick;
    if (!rating) errs.rating = t.reviews.err_rating;
    if (!text.trim() || text.trim().length < 5) errs.text = t.reviews.err_text;
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (!canSubmit) return;

    setSubmitting(true);
    try {
      const r = await fetch(`${API_BASE}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nick: nick.trim(), rating, text: text.trim() }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.status === 429) {
        const nextAt = Number(data?.nextAt) || (Date.now());
        const lastAt = nextAt - COOLDOWN_MS;
        try { localStorage.setItem(COOLDOWN_KEY, String(lastAt)); } catch {}
        setLastReview(lastAt);
        setErrors({ form: t.reviews.cooldown_active });
        return;
      }
      if (r.status === 409 && data?.error === "nick_taken") {
        setErrors({ nick: t.reviews.err_nick_taken });
        return;
      }
      if (!r.ok || !data?.review) throw new Error("submit failed");

      setReviews((prev) => [data.review, ...prev]);
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch {}
      setLastReview(Date.now());
      setNick(""); setRating(0); setText(""); setErrors({});
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      setErrors({ form: t.reviews.err_submit });
    } finally {
      setSubmitting(false);
    }
  }

  const visible = useMemo(() => {
    let arr = reviews.slice();
    if (filterRating) arr = arr.filter((r) => r.rating === filterRating);
    if (search.trim()) {
      const q = search.toLowerCase();
      arr = arr.filter((r) => r.nick.toLowerCase().includes(q) || r.text.toLowerCase().includes(q));
    }
    arr.sort((a, b) => {
      if (sortMode === "new") return b.date - a.date;
      if (sortMode === "old") return a.date - b.date;
      if (sortMode === "high") return b.rating - a.rating || b.date - a.date;
      if (sortMode === "low") return a.rating - b.rating || b.date - a.date;
      return 0;
    });
    return arr;
  }, [reviews, search, filterRating, sortMode]);

  const ratingCounts = useMemo(() => {
    const c = [0, 0, 0, 0, 0];
    for (const r of reviews) if (r.rating >= 1 && r.rating <= 5) c[r.rating - 1]!++;
    return c;
  }, [reviews]);

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <div className="relative min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-3xl">
        <div className="text-center mb-10 space-y-2">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 border border-primary/20 mb-1">
            <MessageSquare className="w-7 h-7 text-primary" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {t.reviews.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-muted-foreground">
            {t.reviews.subtitle_public}
          </motion.p>
          {avgRating && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-yellow-400">{avgRating}</span>
              <span className="text-muted-foreground text-sm">{t.reviews.avg_of} {reviews.length} {t.reviews.reviews_count}</span>
            </motion.div>
          )}
        </div>

        {reviews.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border/50 rounded-2xl p-5 mb-6">
            <p className="text-sm font-semibold mb-3">{t.reviews.distribution}</p>
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingCounts[star - 1] || 0;
                const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFilterRating((curr) => (curr === star ? null : star))}
                    className={`w-full flex items-center gap-3 p-1.5 rounded-lg hover:bg-primary/5 transition-colors ${filterRating === star ? "bg-primary/10" : ""}`}
                    data-testid={`btn-filter-rating-${star}`}
                  >
                    <span className="text-xs w-6 text-muted-foreground tabular-nums">{star}★</span>
                    <div className="flex-1 h-2 rounded-full bg-secondary/60 overflow-hidden">
                      <div className="h-full bg-yellow-400/80" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs w-10 text-right text-muted-foreground tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>
            {filterRating && (
              <button onClick={() => setFilterRating(null)} className="mt-3 text-xs text-primary hover:underline">
                {t.reviews.clear_filter}
              </button>
            )}
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-card border border-border/50 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold mb-5">{t.reviews.leave}</h2>

          {!canSubmit ? (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-sm">
              <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <div>
                <p className="font-semibold text-amber-300">{t.reviews.cooldown_active}</p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {t.reviews.cooldown_next} <strong className="text-foreground">{cooldownLeft}</strong>
                  <br />{t.reviews.cooldown_rule.replace("{days}", String(COOLDOWN_DAYS))}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t.reviews.nick_label}</label>
                <input
                  type="text"
                  placeholder={t.reviews.nick_placeholder}
                  value={nick}
                  maxLength={32}
                  onChange={e => { setNick(e.target.value); setErrors(p => ({...p, nick: ""})); }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-background border ${errors.nick ? "border-red-500/50" : "border-border/60"} focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 text-sm transition-colors`}
                  data-testid="input-nick"
                />
                {errors.nick && <p className="text-xs text-red-400 mt-1">{errors.nick}</p>}
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">{t.reviews.rating_label}</label>
                <StarRating value={rating} onChange={v => { setRating(v); setErrors(p => ({...p, rating: ""})); }} />
                {errors.rating && <p className="text-xs text-red-400 mt-1">{errors.rating}</p>}
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">{t.reviews.text_label}</label>
                <textarea
                  placeholder={t.reviews.text_placeholder}
                  value={text}
                  maxLength={500}
                  rows={4}
                  onChange={e => { setText(e.target.value); setErrors(p => ({...p, text: ""})); }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-background border ${errors.text ? "border-red-500/50" : "border-border/60"} focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 text-sm transition-colors resize-none`}
                  data-testid="input-text"
                />
                <div className="flex justify-between mt-1">
                  {errors.text ? <p className="text-xs text-red-400">{errors.text}</p> : <span />}
                  <span className="text-xs text-muted-foreground">{text.length}/500</span>
                </div>
              </div>

              {errors.form && <p className="text-xs text-red-400">{errors.form}</p>}

              <Button type="submit" disabled={submitting} className="w-full gap-2 bg-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(139,92,246,0.25)]" data-testid="btn-submit-review">
                <Send className="w-4 h-4" />
                {submitting ? t.reviews.sending : t.reviews.send}
              </Button>
            </form>
          )}

          <AnimatePresence>
            {submitted && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-sm text-green-400 font-medium text-center">
                {t.reviews.success}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="bg-card/50 border border-border/40 rounded-2xl p-3 mb-4 flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.reviews.search_placeholder}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-background border border-border/60 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 text-sm"
              data-testid="input-search-reviews"
            />
          </div>
          <div className="flex gap-1.5 items-center">
            <SortBtn active={sortMode === "new"} onClick={() => setSortMode("new")} icon={ArrowDownNarrowWide} label={t.reviews.sort_new} />
            <SortBtn active={sortMode === "old"} onClick={() => setSortMode("old")} icon={ArrowUpNarrowWide} label={t.reviews.sort_old} />
            <SortBtn active={sortMode === "high"} onClick={() => setSortMode("high")} icon={Star} label={t.reviews.sort_high} />
            <SortBtn active={sortMode === "low"} onClick={() => setSortMode("low")} icon={Filter} label={t.reviews.sort_low} />
            <button
              type="button"
              onClick={loadReviews}
              className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
              aria-label="refresh"
              data-testid="btn-refresh-reviews"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {loading && reviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">{t.reviews.loading}</div>
          ) : loadError && reviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">{t.reviews.load_error}</div>
          ) : visible.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>{reviews.length === 0 ? t.reviews.empty : t.reviews.no_match}</p>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {visible.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 80, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.25 } }}
                  transition={{ type: "spring", stiffness: 280, damping: 26, mass: 0.6 }}
                  className="bg-card border border-border/50 rounded-2xl p-5"
                  data-testid={`review-${review.id}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">
                        {review.nick.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{review.nick}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(review.date)}</p>
                      </div>
                    </div>
                    <StarRating value={review.rating} readonly size="sm" />
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">{review.text}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        <div className="mt-8 text-center text-xs text-muted-foreground/60">
          {t.reviews.public_note.replace("{days}", String(COOLDOWN_DAYS))}
        </div>
      </div>
    </div>
  );
}

function SortBtn({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: any; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`p-2 rounded-lg text-xs font-medium transition-colors ${active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"}`}
      data-testid={`btn-sort-${label}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}
