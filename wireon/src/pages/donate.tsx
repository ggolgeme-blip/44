import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  X,
  User,
  Mail,
  Tag,
  AlertTriangle,
  ShoppingCart,
  ExternalLink,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18n, COUNTRY_TO_CURRENCY } from "@/lib/i18n";

import imgHigh1 from "@assets/image_1776668822338.png";
import imgHigh3 from "@assets/image_1776668825165.png";
import imgUnban from "@assets/image_1776668828500.png";
import imgUnmute from "@assets/image_1776668831967.png";
import imgSupport from "@assets/image_1776668836501.png";
import imgLogo from "@assets/image_1776668953537.png";
import unikumHead from "@assets/UnikumM_1776938644355.png";

const EASTER_EGG_KEY = "wireon-egg-seen";
const CONFETTI_EGG_KEY = "wireon-confetti-egg-seen";

function ConfettiRain({ onDone }: { onDone: () => void }) {
  const colors = ["#a78bfa", "#f472b6", "#22d3ee", "#fbbf24", "#34d399", "#f87171", "#c084fc", "#60a5fa"];
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 2.4 + Math.random() * 1.2,
        size: 6 + Math.random() * 8,
        rot: Math.random() * 360,
        rotEnd: Math.random() * 720 - 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.5 ? "rect" : "circle",
        sway: 60 + Math.random() * 120,
      })),
    []
  );

  useEffect(() => {
    const id = window.setTimeout(onDone, 3700);
    return () => window.clearTimeout(id);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[120] pointer-events-none overflow-hidden"
      aria-hidden
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: 0, rotate: p.rot, opacity: 1 }}
          animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 80 : 1000,
            x: [0, p.sway * (p.id % 2 ? 1 : -1) * 0.3, p.sway * (p.id % 2 ? -1 : 1) * 0.6, 0],
            rotate: p.rot + p.rotEnd,
            opacity: [1, 1, 1, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: 0,
            width: p.size,
            height: p.shape === "rect" ? p.size * 0.45 : p.size,
            background: p.color,
            borderRadius: p.shape === "circle" ? "50%" : 2,
            boxShadow: `0 0 8px ${p.color}55`,
          }}
        />
      ))}
    </motion.div>
  );
}

function FireworksAndHead({ src, name, accent, onDone }: { src: string; name: string; accent: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400);
    return () => clearTimeout(t);
  }, [onDone]);

  const sparks = Array.from({ length: 22 });
  const colors = ["#a78bfa", "#22d3ee", "#f472b6", "#fbbf24", "#34d399", "#f87171", accent];

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center">
      <div className="relative w-64 h-64">
        {sparks.map((_, i) => {
          const angle = (i / sparks.length) * Math.PI * 2;
          const dist = 140 + Math.random() * 80;
          const dx = Math.cos(angle) * dist;
          const dy = Math.sin(angle) * dist;
          const color = colors[i % colors.length]!;
          return (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: dx, y: dy, opacity: 0, scale: 0.4 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
              style={{ background: color, boxShadow: `0 0 12px ${color}` }}
            />
          );
        })}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -20 }}
          animate={{ scale: [0, 1.2, 1, 1, 0.8], opacity: [0, 1, 1, 1, 0], rotate: [-20, 0, 0, 0, 10] }}
          transition={{ duration: 2.2, times: [0, 0.2, 0.5, 0.8, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3"
        >
          <div className="relative">
            <div className="absolute inset-0 -m-4 rounded-full blur-2xl" style={{ background: `${accent}66` }} />
            <img
              src={src}
              alt={name}
              className="relative w-32 h-32 object-contain"
              style={{ imageRendering: "pixelated", filter: `drop-shadow(0 0 25px ${accent})` }}
            />
          </div>
          <div className="text-2xl md:text-3xl font-black tracking-wide text-white" style={{ textShadow: `0 0 18px ${accent}` }}>
            {name}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const CURRENCIES: Record<string, { symbol: string; name: string }> = {
  RUB: { symbol: "₽", name: "Российский рубль" },
  USD: { symbol: "$", name: "US Dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British Pound" },
  UAH: { symbol: "₴", name: "Українська гривня" },
  KZT: { symbol: "₸", name: "Қазақстан теңгесі" },
  CNY: { symbol: "¥", name: "人民币" },
  HKD: { symbol: "HK$", name: "港幣" },
  TWD: { symbol: "NT$", name: "新台幣" },
  SGD: { symbol: "S$", name: "Singapore Dollar" },
  JPY: { symbol: "¥", name: "日本円" },
  KRW: { symbol: "₩", name: "원" },
};

const BASE_PRICES_RUB: Record<string, number> = {
  "high-1": 249,
  "high-3": 649,
  unban: 499,
  unmute: 149,
  support: 100,
};

interface DonateItem {
  id: string;
  title: string;
  subtitle?: string;
  perUnit: string;
  features?: string[];
  description?: string;
  popular?: boolean;
  badge?: string;
  img: string;
}

function formatPrice(amount: number, symbol: string, code: string) {
  if (code === "RUB") return `${Math.round(amount)}${symbol}`;
  if (code === "JPY" || code === "KRW") return `${symbol}${Math.round(amount)}`;
  if (code === "USD" || code === "EUR" || code === "GBP" || code === "SGD" || code === "HKD" || code === "TWD") {
    return `${symbol}${amount.toFixed(2)}`;
  }
  return `${amount.toFixed(0)}${symbol}`;
}

interface CheckoutModalProps {
  item: DonateItem;
  priceRub: number;
  priceFormatted: string;
  onClose: () => void;
}

function CheckoutModal({ item, priceRub, priceFormatted, onClose }: CheckoutModalProps) {
  const { t } = useI18n();

  const PAYMENT_METHODS = [
    { id: "intl", label: t.donate.pay_intl, emoji: "💳" },
    { id: "crypto", label: t.donate.pay_crypto, emoji: "🪙" },
  ];

  const [nick, setNick] = useState("");
  const [email, setEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [payMethod, setPayMethod] = useState("intl");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!nick.trim()) e.nick = t.donate.err_nick;
    if (!email.trim() || !email.includes("@")) e.email = t.donate.err_email;
    if (!agreed) e.agreed = t.donate.err_terms;
    return e;
  }

  function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    window.open("https://wireon.mydonate.io/", "_blank");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="relative z-10 w-full max-w-2xl bg-[#1a1a2e] border border-border/50 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border/30">
          <h2 className="text-lg font-bold">{t.donate.modal_title}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-white/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-0">
          <div className="sm:w-48 bg-black/20 p-5 flex flex-col items-center gap-3 sm:border-r border-border/30">
            <img src={item.img} alt={item.title} className="w-32 h-20 object-cover rounded-xl border border-border/30" />
            <div className="text-center">
              <p className="font-bold text-sm">
                {item.title}
                {item.subtitle ? ` [${item.subtitle}]` : ""}
              </p>
              <p className="text-muted-foreground text-xs mt-0.5">{priceFormatted} {item.perUnit}</p>
            </div>
          </div>

          <div className="flex-1 p-5 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">{t.donate.total}</span>
              <span className="font-bold text-foreground">{priceFormatted}</span>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200/80">{t.donate.warning}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <p className="text-xs font-semibold text-muted-foreground">{t.donate.form_intro}</p>

              <div>
                <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border ${errors.nick ? "border-red-500/50" : "border-border/30"} focus-within:border-primary/40 transition-colors`}>
                  <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input
                    type="text"
                    placeholder={t.donate.nick}
                    value={nick}
                    onChange={(e) => { setNick(e.target.value); setErrors((p) => ({ ...p, nick: "" })); }}
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                  />
                </div>
                {errors.nick && <p className="text-xs text-red-400 mt-1 pl-1">{errors.nick}</p>}
              </div>

              <div>
                <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border ${errors.email ? "border-red-500/50" : "border-border/30"} focus-within:border-primary/40 transition-colors`}>
                  <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <input
                    type="email"
                    placeholder={t.donate.email}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                  />
                </div>
                {errors.email && <p className="text-xs text-red-400 mt-1 pl-1">{errors.email}</p>}
              </div>

              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-border/30 focus-within:border-primary/40 transition-colors">
                <Tag className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder={t.donate.coupon}
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">{t.donate.payment_method}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPayMethod(m.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${payMethod === m.id ? "border-primary bg-primary/10 text-primary" : "border-border/40 bg-white/5 hover:border-primary/30 text-muted-foreground"}`}
                    >
                      <span>{m.emoji}</span>
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div
                    className={`mt-0.5 w-4 h-4 flex-shrink-0 rounded border-2 flex items-center justify-center transition-colors ${agreed ? "bg-primary border-primary" : errors.agreed ? "border-red-500/50" : "border-border/50"}`}
                    onClick={() => { setAgreed((v) => !v); setErrors((p) => ({ ...p, agreed: "" })); }}
                  >
                    {agreed && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    {t.donate.terms_pre}{" "}
                    <a href="https://wireon.mydonate.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t.donate.terms_user}</a>,{" "}
                    <a href="https://wireon.mydonate.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t.donate.terms_agent}</a>,{" "}
                    <a href="https://wireon.mydonate.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t.donate.terms_donate}</a>
                  </span>
                </label>
                {errors.agreed && <p className="text-xs text-red-400 mt-1 pl-7">{errors.agreed}</p>}
              </div>

              <Button type="submit" className="w-full gap-2 bg-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <ShoppingCart className="w-4 h-4" />
                {t.donate.buy}
              </Button>
              <p className="text-center text-xs text-muted-foreground/60 flex items-center justify-center gap-1">
                {t.donate.redirect} <ExternalLink className="w-3 h-3" /> wireon.mydonate.io
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Donate() {
  const { t, country } = useI18n();
  const [rates, setRates] = useState<Record<string, number>>({ RUB: 1 });
  const [currency, setCurrency] = useState<string>("USD");
  const [loadingRates, setLoadingRates] = useState(true);
  const [checkout, setCheckout] = useState<DonateItem | null>(null);
  const [eggAvailable, setEggAvailable] = useState(false);
  const [eggPlaying, setEggPlaying] = useState(false);
  const [eggSpin, setEggSpin] = useState(false);
  const [confettiAvailable, setConfettiAvailable] = useState(false);
  const [confettiPlaying, setConfettiPlaying] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(EASTER_EGG_KEY)) setEggAvailable(true);
      if (!localStorage.getItem(CONFETTI_EGG_KEY)) setConfettiAvailable(true);
    } catch {}
  }, []);

  function triggerConfettiEgg() {
    if (confettiPlaying || !confettiAvailable) return;
    try { localStorage.setItem(CONFETTI_EGG_KEY, "1"); } catch {}
    setConfettiAvailable(false);
    setConfettiPlaying(true);
    window.setTimeout(() => setConfettiPlaying(false), 3800);
  }

  function triggerUnikumEgg() {
    if (eggPlaying || !eggAvailable) return;
    try { localStorage.setItem(EASTER_EGG_KEY, "1"); } catch {}
    setEggSpin(true);
    window.setTimeout(() => setEggSpin(false), 900);
    window.setTimeout(() => {
      setEggPlaying(true);
      setEggAvailable(false);
    }, 350);
  }

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/RUB")
      .then((r) => r.json())
      .then((data) => { if (data?.rates) setRates(data.rates); })
      .catch(() => {})
      .finally(() => setLoadingRates(false));
  }, []);

  useEffect(() => {
    if (!country) return;
    const detected = COUNTRY_TO_CURRENCY[country] || "USD";
    if (CURRENCIES[detected]) setCurrency(detected);
  }, [country]);

  function convertPrice(rubAmount: number): string {
    const cur = CURRENCIES[currency] ?? CURRENCIES.USD;
    if (currency === "RUB") return `${rubAmount}${cur.symbol}`;
    const rate = rates[currency] ?? 1;
    const converted = rubAmount * rate;
    return formatPrice(converted, cur.symbol, currency);
  }

  const ITEMS: DonateItem[] = [
    { id: "high-1", title: "HIGH", subtitle: "1 МЕС", perUnit: "/ 1", features: ["Кастомный АФК статус", "Постоянный цвет в чате", "Отключение личного сообщения при входе", "Кастомные диски (/disc burn)", "Любой предмет на голове", "Пинг всех игроков (@here)", "Подпись предмета (/sign)"], img: imgHigh1 },
    { id: "high-3", title: "HIGH", subtitle: "3 МЕС", perUnit: "/ 1", features: ["Кастомный АФК статус", "Постоянный цвет в чате", "Отключение личного сообщения при входе", "Кастомные диски (/disc burn)", "Любой предмет на голове", "Пинг всех игроков (@here)", "Подпись предмета (/sign)"], popular: true, badge: t.donate.popular, img: imgHigh3 },
    { id: "unban", title: t.donate.title_unban, perUnit: "/ 1", description: t.donate.desc_unban, img: imgUnban },
    { id: "unmute", title: t.donate.title_unmute, perUnit: "/ 1", description: t.donate.desc_unmute, img: imgUnmute },
    { id: "support", title: t.donate.title_support, perUnit: "/ 1", description: t.donate.desc_support, img: imgSupport },
  ];

  const activeCur = CURRENCIES[currency] ?? CURRENCIES.USD;

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden py-12 px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <AnimatePresence>
        {checkout && (
          <CheckoutModal
            item={checkout}
            priceRub={BASE_PRICES_RUB[checkout.id]}
            priceFormatted={convertPrice(BASE_PRICES_RUB[checkout.id])}
            onClose={() => setCheckout(null)}
          />
        )}
        {eggPlaying && (
          <FireworksAndHead
            key="unikum-egg"
            src={unikumHead}
            name="UnikumM"
            accent="#a78bfa"
            onDone={() => setEggPlaying(false)}
          />
        )}
        {confettiPlaying && (
          <ConfettiRain key="confetti-egg" onDone={() => setConfettiPlaying(false)} />
        )}
      </AnimatePresence>

      <div className="container relative z-10 mx-auto max-w-5xl">
        <div className="text-center mb-10 space-y-4">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
            <motion.button
              type="button"
              onClick={triggerUnikumEgg}
              animate={
                eggSpin
                  ? { rotate: [0, 360], scale: [1, 0.85, 1] }
                  : eggAvailable
                  ? { y: [0, -4, 0] }
                  : { rotate: 0, scale: 1 }
              }
              transition={
                eggSpin
                  ? { duration: 0.85, ease: "easeInOut" }
                  : eggAvailable
                  ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
              whileTap={eggAvailable ? { scale: 0.92 } : undefined}
              aria-label="Wireon"
              className={`relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_25px_rgba(0,210,210,0.3)] ${eggAvailable ? "cursor-pointer ring-2 ring-primary/50 hover:ring-primary/80" : "cursor-default"}`}
              data-testid="btn-donate-egg"
            >
              <img src={imgLogo} alt="Wireon" className="w-full h-full object-cover" />
              {eggAvailable && <span className="absolute inset-0 rounded-full animate-ping bg-primary/20 pointer-events-none" />}
            </motion.button>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {t.donate.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mx-auto">
            {t.donate.subtitle}
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex justify-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border/60 text-sm font-medium opacity-90 cursor-not-allowed select-none"
              title={t.donate.currency_locked}
              data-testid="currency-locked"
            >
              <Lock className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-primary font-bold">{activeCur.symbol}</span>
              <span>{activeCur.name}</span>
              <span className="text-muted-foreground">({currency})</span>
              <span className="text-xs text-muted-foreground/70 ml-1 hidden sm:inline">· {t.donate.currency_locked}</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className={`relative rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] ${item.popular ? "border-primary/50" : "border-border/50"} bg-card/50`}
            >
              {item.popular && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />}
              {item.badge && (
                <div className="absolute top-3 right-3 z-10">
                  {item.popular ? (
                    <motion.button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); triggerConfettiEgg(); }}
                      whileHover={confettiAvailable ? { scale: 1.08 } : undefined}
                      whileTap={confettiAvailable ? { scale: 0.94 } : undefined}
                      animate={confettiAvailable ? { y: [0, -2, 0] } : { y: 0 }}
                      transition={confettiAvailable ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
                      className={confettiAvailable ? "cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/60 rounded-full" : "cursor-default"}
                      aria-label={item.badge}
                      data-testid="btn-badge-egg"
                    >
                      <Badge className={`bg-primary text-primary-foreground text-xs px-2 ${confettiAvailable ? "shadow-[0_0_10px_rgba(167,139,250,0.55)]" : ""}`}>
                        {item.badge}
                      </Badge>
                    </motion.button>
                  ) : (
                    <Badge className="bg-primary text-primary-foreground text-xs px-2">{item.badge}</Badge>
                  )}
                </div>
              )}

              <div className="relative h-36 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3">
                  {loadingRates ? (
                    <div className="h-7 w-20 bg-white/10 rounded animate-pulse" />
                  ) : (
                    <span className="text-2xl font-black text-white drop-shadow-lg">
                      {convertPrice(BASE_PRICES_RUB[item.id])}
                    </span>
                  )}
                  <span className="text-white/60 text-xs ml-1">{item.perUnit}</span>
                </div>
              </div>

              <div className="p-4 flex-1 space-y-1.5">
                {item.features && (
                  <>
                    <p className="text-xs font-semibold text-muted-foreground mb-2">{t.donate.become_available}</p>
                    {item.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                        {f}
                      </div>
                    ))}
                  </>
                )}
                {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
              </div>

              <div className="p-4 pt-0">
                <Button
                  onClick={() => setCheckout(item)}
                  className="w-full gap-2 bg-primary hover:bg-primary/90 transition-all shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                >
                  {t.donate.buy_btn}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="text-center p-5 rounded-xl bg-card/30 border border-primary/10 max-w-lg mx-auto flex items-center gap-4">
          <Heart className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-sm font-medium text-foreground/70 italic text-left">{t.donate.thanks_quote}</p>
        </motion.div>
      </div>
    </div>
  );
}
