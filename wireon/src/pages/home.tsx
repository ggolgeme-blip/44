import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import ServerStatus from "@/components/server-status";
import YouTubeSection from "@/components/youtube-section";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/hooks/use-theme";
import { SiTiktok, SiYoutube, SiDiscord, SiTelegram } from "react-icons/si";

const TAGLINES_RU = [
  "Minecraft сервер нового поколения. Погрузись в уникальный мир выживания.",
  "Ванильный сервер — без приватов и заявок на входе, чистая выживалка.",
  "Уютное комьюнити, в котором тебя реально ждут.",
  "Сюжетные локации, расследования и загадки на каждом шагу.",
  "Кастомные механики: браки, города, кальяны, кораллы и много чего ещё.",
  "1.21.10 — 1.21.11 Java Edition. Заходи и играй.",
  "Регулярные ивенты и сезоны с уникальным сюжетом.",
  "Бережный донат: только на поддержку сервера.",
  "Активная админка, отзывчивые модераторы и хелперы.",
  "Адекватные правила и нулевая толерантность к читерам.",
  "RP-команды, /do /try /me — отыгрывай как хочешь.",
  "Лучшие моменты — в нашем TikTok и YouTube.",
];

const TAGLINES_EN = [
  "A next-generation Minecraft server. Dive into a unique survival world.",
  "Vanilla-friendly survival — no claims, no whitelists at the door.",
  "A cozy community that actually welcomes you.",
  "Story locations, investigations and mysteries everywhere.",
  "Custom mechanics: marriages, towns, hookahs, corals and more.",
  "1.21.10 — 1.21.11 Java Edition. Just connect and play.",
  "Regular events and seasons with their own storyline.",
  "Fair donations — only to keep the server alive.",
  "Active admins, responsive mods and helpers.",
  "Sane rules and zero tolerance for cheaters.",
  "RP commands /do /try /me — roleplay your way.",
  "Best moments live on our TikTok and YouTube.",
];

const TAGLINES_UK = [
  "Minecraft сервер нового покоління. Пориньте в унікальний світ виживання.",
  "Ванільний сервер — без приватів і заявок на вході, чисте виживання.",
  "Затишна спільнота, в якій тобі реально раді.",
  "Сюжетні локації, розслідування та загадки на кожному кроці.",
  "Кастомні механіки: шлюби, міста, кальяни, корали і багато ще.",
  "1.21.10 — 1.21.11 Java Edition. Заходь і грай.",
  "Регулярні івенти та сезони з унікальним сюжетом.",
  "Дбайливий донат: лише на підтримку сервера.",
  "Активна адмінка, чуйні модератори та хелпери.",
  "Адекватні правила і нульова толерантність до читерів.",
  "RP-команди /do /try /me — відігравай як хочеш.",
  "Найкращі моменти — у нашому TikTok та YouTube.",
];

const TAGLINES_ZH = [
  "新一代 Minecraft 服务器，沉浸在独特的生存世界中。",
  "原版风味生存——入服无圈地、无白名单。",
  "真正欢迎你的温馨社区。",
  "剧情地点、调查与谜题无处不在。",
  "自定义机制：婚姻、城镇、水烟、珊瑚等等。",
  "1.21.10 — 1.21.11 Java 版，直接登录开玩。",
  "定期活动和带剧情的赛季。",
  "良心捐赠：只为维持服务器运行。",
  "活跃的管理、响应迅速的版主与助手。",
  "合理规则，对作弊者零容忍。",
  "RP 指令 /do /try /me——按你想要的方式扮演。",
  "精彩瞬间尽在我们的 TikTok 与 YouTube。",
];

function getTaglines(lang: string): string[] {
  if (lang === "en") return TAGLINES_EN;
  if (lang === "uk") return TAGLINES_UK;
  if (lang === "zh") return TAGLINES_ZH;
  return TAGLINES_RU;
}

function FrostpunkSilhouettes() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-[1] pointer-events-none select-none" aria-hidden>
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="w-full h-[180px] md:h-[220px] opacity-70"
        style={{ filter: "drop-shadow(0 -2px 12px rgba(255,170,80,0.15))" }}
      >
        <defs>
          <linearGradient id="fp-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(210 25% 14%)" />
            <stop offset="100%" stopColor="hsl(210 30% 6%)" />
          </linearGradient>
        </defs>
        <path
          d="M0 220 L0 160 L60 160 L60 110 L100 90 L140 110 L140 160 L200 160 L200 130 L240 130 L240 90 L260 70 L280 90 L280 130 L320 130 L320 160 L380 160 L380 100 L420 80 L460 100 L460 160 L520 160 L520 130 L560 130 L560 90 L600 60 L640 90 L640 130 L680 130 L680 160 L740 160 L740 110 L780 90 L820 110 L820 160 L880 160 L880 130 L920 130 L920 90 L960 70 L1000 90 L1000 160 L1060 160 L1060 120 L1100 100 L1140 120 L1140 160 L1200 160 L1200 220 Z"
          fill="url(#fp-grad)"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  const { t, lang } = useI18n();
  const { theme } = useTheme();
  const [taglineIdx, setTaglineIdx] = useState(0);

  const taglines = useMemo(() => getTaglines(lang), [lang]);

  useEffect(() => {
    setTaglineIdx(Math.floor(Math.random() * taglines.length));
    const id = window.setInterval(() => {
      setTaglineIdx((i) => (i + 1) % taglines.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [taglines.length]);

  const isFrostpunk = theme === "frostpunk";

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]"></div>
      </div>

      {isFrostpunk && <FrostpunkSilhouettes />}

      <div className="container relative z-10 mx-auto px-4 py-16 md:py-32 flex flex-col lg:flex-row items-center justify-center gap-12 flex-1">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left space-y-8"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
            >
              Java 1.21.10 — 1.21.11
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-primary/50 drop-shadow-[0_0_25px_rgba(139,92,246,0.3)] flex items-center justify-center lg:justify-start gap-3">
              WIREON
            </h1>

            <div className="relative h-[3.5rem] md:h-[4rem] max-w-xl mx-auto lg:mx-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={taglineIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45 }}
                  className="text-xl md:text-2xl text-muted-foreground font-light"
                  data-testid="text-tagline"
                >
                  {taglines[taglineIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="/wiki">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] transition-all" data-testid="btn-goto-wiki">
                {t.home.btn_wiki}
              </Button>
            </Link>
            <Link href="/donate">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 border-primary/50 hover:bg-primary/10" data-testid="btn-goto-donate">
                {t.home.btn_donate}
              </Button>
            </Link>
          </div>

          <div className="pt-8 flex items-center justify-center lg:justify-start gap-4">
            <SocialLink href="https://www.tiktok.com/@wireon.su?is_from_webapp=1&sender_device=pc" icon={SiTiktok} label="TikTok" mode="spin" />
            <SocialLink href="https://www.youtube.com/@wireon-su" icon={SiYoutube} label="YouTube" mode="bounce" />
            <SocialLink href="https://discord.com/invite/wireon" icon={SiDiscord} label="Discord" mode="spin" />
            <SocialLink href="https://t.me/wireon_su" icon={SiTelegram} label="Telegram" mode="tilt" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex-1 w-full max-w-md"
        >
          <ServerStatus />
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-4 pb-16 max-w-5xl">
        <YouTubeSection />
      </div>
    </div>
  );
}

function SocialLink({ href, icon: Icon, label, mode }: { href: string; icon: any; label: string; mode: "spin" | "bounce" | "tilt" }) {
  const motionProps = (() => {
    switch (mode) {
      case "spin":
        return { whileHover: { rotate: 360 }, transition: { duration: 0.8, ease: "easeInOut" as const } };
      case "bounce":
        return { whileHover: { y: [0, -10, 0, -5, 0], transition: { duration: 0.7, ease: "easeOut" as const } } };
      case "tilt":
        return { whileHover: { rotate: [-12, 12, -8, 8, 0], transition: { duration: 0.6 } } };
    }
  })();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-testid={`link-social-${label.toLowerCase()}`}
      className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:-translate-y-1 inline-flex"
    >
      <motion.span {...motionProps} className="inline-flex">
        <Icon className="w-6 h-6" />
      </motion.span>
    </a>
  );
}
