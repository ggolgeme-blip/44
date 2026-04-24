import { motion } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SiYoutube, SiTelegram, SiSpotify, SiTwitch } from "react-icons/si";
import { Shield } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import YouTubeSection from "@/components/youtube-section";

import headUnikum from "@assets/UnikumM_1776938644355.png";
import headFlawot from "@assets/flawot(2)_1776938640381.png";
import headV1shnu from "@assets/V1shnu_1776938647225.png";
import headAuthor from "@assets/AuthorEmt_1776938638462.png";
import headBodii from "@assets/bodii17_1776938656971.png";
import headHoziain from "@assets/hoziain_murki_(1)_1776938636340.png";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  extraNote?: string;
  badge: string;
  badgeColor?: string;
  glow: string;
  head?: string;
  links?: {
    youtube?: string;
    telegram?: string;
    spotify?: string;
    twitch?: string;
  };
  isSpecial?: boolean;
}

const GLOWS = {
  red: "radial-gradient(circle at var(--mx) var(--my), rgba(239,68,68,0.55), transparent 60%)",
  blue: "radial-gradient(circle at var(--mx) var(--my), rgba(59,130,246,0.55), transparent 60%)",
  pink: "radial-gradient(circle at var(--mx) var(--my), rgba(236,72,153,0.55), transparent 60%)",
  orange: "radial-gradient(circle at var(--mx) var(--my), rgba(249,115,22,0.6), transparent 60%)",
  violet: "radial-gradient(circle at var(--mx) var(--my), rgba(139,92,246,0.55), transparent 60%)",
  multi: "conic-gradient(from 0deg at var(--mx) var(--my), rgba(239,68,68,0.55), rgba(139,92,246,0.55), rgba(59,130,246,0.55), rgba(239,68,68,0.55))",
};

const TEAM: TeamMember[] = [
  {
    name: "UnikumM",
    role: "Владелец сервера",
    description: "Основатель и главный идеолог проекта Wireon. Отвечает за развитие сервера, стратегию, организацию команды и принятие ключевых решений. Именно благодаря его видению Wireon стал тем, чем является сегодня — уникальным Minecraft-проектом для СНГ-сообщества.",
    badge: "Владелец",
    badgeColor: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    glow: GLOWS.red,
    head: headUnikum,
  },
  {
    name: "flawot",
    role: "Программист первого сезона",
    description: "Главный разработчик первого сезона Wireon. Написал кастомные плагины и механики, которые заложили фундамент уникального геймплея сервера. Создал техническую базу, на которой строился весь первый сезон.",
    extraNote: "На втором сезоне в разработке не участвует.",
    badge: "Программист",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    glow: GLOWS.blue,
    head: headFlawot,
  },
  {
    name: "V1shnu (Ламина)",
    role: "Музыкант проекта",
    description: "Создатель музыкального сопровождения и атмосферы Wireon. Авторские треки V1shnu придают серверу особую идентичность — именно музыка создаёт то настроение, которое игроки чувствуют с первых секунд на сервере. Активен в YouTube и Telegram.",
    badge: "Музыкант",
    badgeColor: "bg-pink-500/20 text-pink-400 border-pink-500/30",
    glow: GLOWS.pink,
    head: headV1shnu,
    links: { youtube: "https://www.youtube.com/@Lamina_kk", telegram: "https://t.me/TheKukaWorks" },
  },
  {
    name: "AuthorEmT",
    role: "Строитель Лора",
    description: "Занимается созданием лорных построек и локаций на сервере. Благодаря его работе мир Wireon наполняется уникальными строениями, которые погружают игроков в атмосферу проекта и дополняют сюжет сервера.",
    badge: "Строитель",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    glow: GLOWS.orange,
    head: headAuthor,
  },
  {
    name: "bodii17",
    role: "Куратор Контент-Мейкеров",
    description: "Отвечает за развитие контент-мейкерского направления Wireon: поиск и поддержка стримеров, YouTuber'ов и других создателей контента, снимающих о сервере. Ведёт новостной Telegram-канал Wireon, публикует анонсы и обновления. Автор музыкального контента на Spotify.",
    badge: "Куратор КМ",
    badgeColor: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    glow: GLOWS.violet,
    head: headBodii,
    links: {
      youtube: "https://www.youtube.com/@bodii22890",
      spotify: "https://open.spotify.com/user/31vjo6fjelcxguskhu3fupbleqom",
      telegram: "https://t.me/bodii17",
    },
  },
];

const SPECIAL_MEMBER: TeamMember = {
  name: "hoziain_murki (faspadio)",
  role: "Создатель этого фанатского сайта",
  description: "Разработал и поддерживает этот фанатский сайт Wireon. Активный участник сообщества, стример на Twitch. В будущем рассматривается как потенциальный скриптёр и технический администратор проекта. Сайт создан с любовью к серверу и его комьюнити.",
  extraNote: "Не является официальным членом команды проекта.",
  badge: "Фан-сайт",
  isSpecial: true,
  glow: GLOWS.multi,
  head: headHoziain,
  links: {
    twitch: "https://www.twitch.tv/faspadio_if_tve",
    youtube: "https://www.youtube.com/@hacer599_hoziain_murki",
  },
};

export default function Team() {
  const { t } = useI18n();
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center mb-14 space-y-4">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          {t.team.title}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t.team.subtitle}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        {TEAM.map((member, index) => (
          <TeamCard key={member.name} member={member} index={index} />
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <h2 className="text-xl font-bold mb-5 text-center text-muted-foreground uppercase tracking-wider text-sm">
          {t.team.special_thanks}
        </h2>
        <div className="max-w-2xl mx-auto">
          <TeamCard member={SPECIAL_MEMBER} index={0} />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="p-8 rounded-2xl bg-secondary/20 border border-border/40 text-center max-w-3xl mx-auto space-y-3">
        <Shield className="w-8 h-8 text-primary mx-auto" />
        <p className="text-lg font-semibold text-foreground">{t.team.helpers_title}</p>
        <p className="text-muted-foreground leading-relaxed">{t.team.helpers_desc}</p>
      </motion.div>

      <YouTubeSection />
    </div>
  );
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hover, setHover] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      data-testid={`team-card-${member.name}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={
        {
          "--mx": `${pos.x}%`,
          "--my": `${pos.y}%`,
        } as React.CSSProperties
      }
      className="relative group"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 blur-md z-0"
        style={{ background: member.glow }}
      />
      <Card
        className={`relative z-10 h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
          member.isSpecial
            ? "border-dashed border-2 border-muted-foreground/30 bg-background/40"
            : "bg-card/80 backdrop-blur-sm"
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-overlay"
          style={{ background: member.glow }}
        />

        <CardHeader className="pb-2 relative">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            {member.head && (
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-secondary/40 border border-border/40 p-1 flex items-center justify-center overflow-hidden">
                <img
                  src={member.head}
                  alt={member.name}
                  className="w-full h-full object-contain"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl font-bold mb-2">{member.name}</CardTitle>
              <Badge
                variant="outline"
                className={`text-xs font-semibold ${member.badgeColor || "border-muted-foreground/40 text-muted-foreground"}`}
              >
                {member.badge}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 relative">
          <div>
            <p className="font-semibold text-sm text-primary mb-1">{member.role}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
            {member.extraNote && <p className="text-xs text-muted-foreground/70 italic mt-2">{member.extraNote}</p>}
          </div>

          {member.links && (
            <div className="flex gap-2 pt-1 flex-wrap">
              {member.links.youtube && <SocialIcon href={member.links.youtube} icon={SiYoutube} label="YouTube" color="hover:bg-red-600" />}
              {member.links.telegram && <SocialIcon href={member.links.telegram} icon={SiTelegram} label="Telegram" color="hover:bg-blue-500" />}
              {member.links.spotify && <SocialIcon href={member.links.spotify} icon={SiSpotify} label="Spotify" color="hover:bg-green-500" />}
              {member.links.twitch && <SocialIcon href={member.links.twitch} icon={SiTwitch} label="Twitch" color="hover:bg-purple-600" />}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SocialIcon({ href, icon: Icon, label, color }: { href: string; icon: any; label: string; color: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-testid={`link-social-${label.toLowerCase()}`}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-secondary/50 text-muted-foreground hover:text-white transition-all ${color}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </a>
  );
}
