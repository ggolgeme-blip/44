import { useState, useMemo, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Link2, HelpCircle, Terminal, Hammer, Cpu, BookOpen, Search, X, Shield, Clock, Building2, Users, Archive, AlertTriangle, MessageSquare, Hammer as HammerIcon, Coins, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLightbox } from "@/components/lightbox";

import s1img1 from "@assets/image_1776667454389.png";
import s1img2 from "@assets/image_1776667461679.png";
import s1img3 from "@assets/image_1776667465916.png";
import s1img4 from "@assets/image_1776667469335.png";
import s1img5 from "@assets/image_1776667472100.png";
import s1img6 from "@assets/image_1776667474747.png";
import s1img7 from "@assets/image_1776667477634.png";
import s1img8 from "@assets/image_1776667480589.png";
import s1img9 from "@assets/image_1776667483255.png";
import s1img10 from "@assets/image_1776667486452.png";
import s1img11 from "@assets/image_1776667488991.png";
import s1img12 from "@assets/image_1776667492254.png";
import s1img13 from "@assets/image_1776667495167.png";
import s1img14 from "@assets/image_1776667506056.png";
import s1img15 from "@assets/image_1776667508627.png";
import s1img16 from "@assets/image_1776667511320.png";

import craftFloweringAmethyst from "@assets/image_1776667802368.png";
import craftAmethyst from "@assets/image_1776667805485.png";
import craftBlackDye from "@assets/image_1776667808811.png";
import craftLightBlock from "@assets/image_1776667815523.png";
import craftRing from "@assets/image_1776667763176.png";
import craftDivorce from "@assets/image_1776667766846.png";
import craftExtra1 from "@assets/image_1776667744741.png";
import craftExtra2 from "@assets/image_1776667753257.png";
import craftExtra3 from "@assets/image_1776667756980.png";
import tabWorldImg from "@assets/image_1776940957546.png";

const GB_PROXY = "https://wireon.gitbook.io/wireon-1/~gitbook/image?url=";
const GB_LIGHT_GIF = GB_PROXY + "https%3A%2F%2F1495267386-files.gitbook.io%2F%7E%2Ffiles%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252FOf3nSjZaZ1Fms19HIHhe%252Fuploads%252FzJnRGZNoyWZE974AB92r%252F%25D0%25B4%25D0%25B0-%25D0%25B1%25D1%2583%25D0%25B4%25D0%25B5%25D1%2582-%25D1%2581%25D0%25B2%25D0%25B5%25D1%2582.gif%3Falt%3Dmedia%26token%3Db3374b30-f0cb-45fe-8ab9-b2c10750c683&width=768&dpr=3&quality=100&sign=ed6e49b0&sv=2";
const GB_ANON_BOOK = GB_PROXY + "https%3A%2F%2F1495267386-files.gitbook.io%2F%7E%2Ffiles%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252FOf3nSjZaZ1Fms19HIHhe%252Fuploads%252FHTr0MHe8WyURfwWXbPGg%252F%25D0%25B0%25D0%25BD%25D0%25BE%25D0%25BD%25D0%25B8%25D0%25BC%25D0%25BD%25D0%25B0%25D1%258F-%25D0%25BA%25D0%25BD%25D0%25B8%25D0%25B3%25D0%25B0.gif%3Falt%3Dmedia%26token%3Ddab2bcad-7ec8-4e2f-b5be-8f51ac4c5a6a&width=400&dpr=3&quality=100&sign=d99ce64f&sv=2";

type SectionId = "useful" | "commands" | "crafts" | "mechanics" | "rules" | "season1";

const SECTIONS: { id: SectionId; label: string; icon: any }[] = [
  { id: "useful", label: "Полезности", icon: Link2 },
  { id: "commands", label: "Команды", icon: Terminal },
  { id: "crafts", label: "Крафты", icon: Hammer },
  { id: "mechanics", label: "Механики", icon: Cpu },
  { id: "rules", label: "Правила", icon: Shield },
  { id: "season1", label: "1 Сезон", icon: BookOpen },
];

const MECHANICS_UPDATED_AT = Date.UTC(2026, 3, 8);
const RULES_UPDATED_AT = Date.UTC(2026, 3, 8);

function pluralRu(n: number, forms: [string, string, string]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

function timeAgoRu(ts: number): string {
  const days = Math.max(0, Math.floor((Date.now() - ts) / 86400000));
  if (days === 0) return "сегодня";
  if (days === 1) return "вчера";
  return `${days} ${pluralRu(days, ["день", "дня", "дней"])} назад`;
}

function UpdateTimer({ ts }: { ts: number }) {
  const [, force] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => force(v => v + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground/80 mb-4 px-3 py-1.5 rounded-full bg-card/60 border border-border/40 w-fit">
      <Clock className="w-3 h-3" />
      <span>Последнее обновление: <span className="text-foreground/80 font-medium">{timeAgoRu(ts)}</span></span>
    </div>
  );
}

const SEARCH_INDEX: { section: SectionId; title: string; content: string }[] = [
  { section: "useful", title: "Полезные ссылки", content: "Discord сервера discord telegram канал youtube tiktok сборки сервера на Modrinth конвертер mrpack в zip mrpacktozip" },
  { section: "useful", title: "Часто задаваемые вопросы FAQ", content: "Как попасть на сервер нужно зайти в Discord сервера и заполнить заявку после одобрения можно заходить на сервер. Какой IP адрес mc.wireon.su альтернативный mc.wireon.pro. Какая версия 1.21.10 1.21.11 Java Edition. Где посмотреть механики сервера все механики собраны на вкладке Механики в этой вики. Где список команд список команд находится на вкладке Команды в этой вики. Есть вопрос которого нет в FAQ напишите в Discord сервера и уточните вопрос у администрации." },
  { section: "commands", title: "Административные и общие команды", content: "/town меню городов регистрация просмотр коалиций информация. /admins команда для вызова администрации на сервере. /renameitem переименовать предмет в руке. /autograph оставить автограф на предмете защита названия и описания. /anon подписать книгу как неизвестный. /description установить описание персонажа видно при ПКМ. /ignore игнорировать личные сообщения от игрока. /msgtoggle выключить личные сообщения. /chatsettings настройки чата скрыть смерти заходы достижения. /stats показывает статистику игрока убийства смерти первый заход количество сессий. /premium вход на сервер без пароля для владельцев лицензии. /online ник показывает когда игрок был последний раз онлайн. /onlinetop топ игроков по наигранному времени. /afktop топ игроков по времени в АФК. /online playtime посмотреть время игры и количество заходов. /unban снять с себя бан доступно после покупки разбана на сайте доната. /unmute снять с себя мут доступно после покупки размута на сайте доната." },
  { section: "commands", title: "РП-команды", content: "/do совершение действия от 3-го лица. /try выдаёт вероятность определённого события. /me совершение действия от 1-го лица." },
  { section: "crafts", title: "Крафт цветущего аметиста", content: "Крафт цветущего аметиста кристалл блок аметист" },
  { section: "crafts", title: "Крафт аметиста", content: "Крафт аметиста кристалл" },
  { section: "crafts", title: "Крафт чёрного красителя", content: "Крафт чёрного красителя dye black" },
  { section: "crafts", title: "Крафт блоков света", content: "Крафт блоков света фонарь light block" },
  { section: "crafts", title: "Дополнительные крафты", content: "Дополнительный крафт extra recipes" },
  { section: "crafts", title: "Система браков — крафты", content: "Обручальное кольцо документ о расторжении брака crafting marry ring divorce" },
  { section: "mechanics", title: "Архив сюжетных механик", content: "Сюжетные механики из прошлых сезонов архив легаси аномалии артефакты" },
  { section: "mechanics", title: "Порталы в Ад", content: "Модифицированная механика порталов в Нижний мир nether портал ад" },
  { section: "mechanics", title: "Кораллы", content: "Особое поведение кораллов в воде coral" },
  { section: "mechanics", title: "Ник при ПКМ", content: "Отображение ника игрока при правом клике ПКМ description описание персонажа" },
  { section: "mechanics", title: "Камнерез и Дерево", content: "Использование камнереза для дерева доски planks stonecutter" },
  { section: "mechanics", title: "Улучшенные рамки", content: "Невидимые рамки и расширенные опции frames item frame" },
  { section: "mechanics", title: "Стук в дверь", content: "Возможность стучать в дверь knock door" },
  { section: "mechanics", title: "Кальян", content: "Кальян дым hookah курение пар" },
  { section: "mechanics", title: "Анонимные книги", content: "Позволяет подписать созданную книгу как Неизвестный скрывая реальный ник создателя для этого напишите команду /anon перед подписанием книги anon аноним" },
  { section: "mechanics", title: "Система городов", content: "Города поселения коалиции town регистрация" },
  { section: "mechanics", title: "Катание на игроках", content: "Можно ездить на других игроках верхом седло riding mount" },
  { section: "mechanics", title: "Блокировка шаблонов и карт", content: "Защита и блокировка шаблонов и карт lock template map" },
  { section: "mechanics", title: "Система браков", content: "Свадьба женитьба партнёр брак marry wedding kiss поцелуй" },
  { section: "mechanics", title: "Настройка блока света", content: "Регулировка яркости блока света light level brightness" },
  { section: "mechanics", title: "Отображение мира в Табе", content: "Зелёный обычный мир красный нижний мир фиолетовый энд цвет тип мира таб tab" },
  { section: "mechanics", title: "Переработка в котле", content: "Котёл с водой позволяет мгновенно изменять свойства предметов за счёт траты уровня воды медь земля бетон cauldron" },
  { section: "rules", title: "Общие положения", content: "Незнание правил не освобождает от ответственности администрация модератор бан мут предупреждение жалоба" },
  { section: "rules", title: "Чат и общение", content: "Оскорбления флуд капс реклама спам мат рекламирование сторонних серверов токсичность правила чата" },
  { section: "rules", title: "Игровой процесс", content: "Гриферство кража убийство ПвП ловушки урон постройкам обман читы x-ray мини-карта запрещённые моды" },
  { section: "rules", title: "Постройки и территория", content: "Постройки приваты территория города расстояние между постройками 18+ контент свастика нацистская символика" },
  { section: "rules", title: "Ролевая игра RP", content: "Роль персонаж RP отыгрыш метагейм павергейм мариод сюжет нарушения ролевой игры" },
  { section: "rules", title: "Донат и привилегии", content: "Донат привилегии возврат средств чарджбэк передача аккаунта продажа покупка обмен" },
  { section: "rules", title: "Наказания", content: "Бан мут предупреждение варн кик жалоба апелляция разбан размут" },
  { section: "season1", title: "Сюжет — 1 сезон", content: "Первый сезон сектор портал паутина 137 корпус А Уникум радиовышка взрыв архив радиация катастрофа исследовательский центр" },
];

function tokens(q: string) {
  return q.toLowerCase().split(/\s+/).map(w => w.trim()).filter(w => w.length >= 2);
}

function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const escaped = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(re);
  const lowerWords = new Set(words.map(w => w.toLowerCase()));
  return (
    <>
      {parts.map((part, i) =>
        lowerWords.has(part.toLowerCase()) ? (
          <mark key={i} className="bg-primary/30 text-foreground rounded px-0.5">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function snippet(text: string, words: string[], radius = 60): string {
  const lower = text.toLowerCase();
  let firstIdx = -1;
  for (const w of words) {
    const idx = lower.indexOf(w);
    if (idx >= 0 && (firstIdx < 0 || idx < firstIdx)) firstIdx = idx;
  }
  if (firstIdx < 0) return text.slice(0, radius * 2) + (text.length > radius * 2 ? "…" : "");
  const start = Math.max(0, firstIdx - radius);
  const end = Math.min(text.length, firstIdx + radius * 2);
  return (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
}

function WikiImage({ src, alt, caption }: { src: string; alt?: string; caption?: string }) {
  const { open } = useLightbox();

  function handleClick() {
    const all = Array.from(
      document.querySelectorAll<HTMLImageElement>("img[data-wiki-img]")
    );
    const images = all.map((el) => ({
      src: el.dataset.wikiImg!,
      alt: el.alt,
      caption: el.dataset.wikiCaption || undefined,
    }));
    const idx = all.findIndex((el) => el.dataset.wikiImg === src);
    open(images, idx >= 0 ? idx : 0);
  }

  return (
    <figure className="my-3 inline-block max-w-lg w-full">
      <button
        type="button"
        onClick={handleClick}
        className="relative block w-full cursor-zoom-in group"
        data-testid="wiki-image-btn"
      >
        <span
          aria-hidden
          className="absolute -inset-3 rounded-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.5) blur(28px)",
            zIndex: 0,
          }}
        />
        <img
          src={src}
          alt={alt || ""}
          data-wiki-img={src}
          data-wiki-caption={caption || ""}
          className="relative z-10 rounded-xl border border-border/40 w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
          loading="lazy"
        />
      </button>
      {caption && (
        <figcaption className="text-xs text-muted-foreground mt-1.5 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Cmd({ children }: { children: string }) {
  return (
    <code className="font-mono text-sm bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">{children}</code>
  );
}

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <div className="mb-8" id={id}>
      <h3 className="text-lg font-bold mb-3 text-foreground pb-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:w-24 after:bg-gradient-to-r after:from-primary/60 after:to-transparent">{title}</h3>
      {children}
    </div>
  );
}

function CommandRow({ cmd, desc }: { cmd: string; desc: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 py-2 border-b border-border/20 last:border-0">
      <Cmd>{cmd}</Cmd>
      <span className="text-sm text-muted-foreground sm:pt-0.5">{desc}</span>
    </div>
  );
}

function UsefulSection() {
  return (
    <div className="space-y-8">
      <Section title="Полезные ссылки">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            { label: "Discord сервера", url: "https://discord.com/invite/wireon" },
            { label: "Telegram канал", url: "https://t.me/wireon_su" },
            { label: "YouTube", url: "https://www.youtube.com/@wireon-su" },
            { label: "TikTok", url: "https://www.tiktok.com/@wireon.su" },
            { label: "Сборки сервера на Modrinth", url: "https://modrinth.com/organization/wireon" },
            { label: "Конвертер .mrpack в .zip", url: "https://mrpacktozip.playdown.in/" },
          ].map(link => (
            <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-all text-sm font-medium group">
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              {link.label}
            </a>
          ))}
        </div>
      </Section>

      <Section title="Часто задаваемые вопросы">
        <div className="space-y-3">
          {[
            { q: "Как попасть на сервер?", a: "Нужно зайти в Discord сервера и заполнить заявку. После одобрения можно заходить на сервер." },
            { q: "Какой IP адрес?", a: "mc.wireon.su (альтернативный: mc.wireon.pro)" },
            { q: "Какая версия?", a: "1.21.10 (Java Edition)" },
            { q: "Где посмотреть механики сервера?", a: "Все механики собраны на вкладке «Механики» в этой вики." },
            { q: "Где список команд?", a: "Список команд находится на вкладке «Команды» в этой вики." },
            { q: "Есть вопрос, которого нет в FAQ?", a: "Напишите в Discord сервера и уточните вопрос у администрации." },
          ].map(item => (
            <div key={item.q} className="p-4 rounded-xl bg-card border border-border/40">
              <div className="flex items-start gap-2 mb-1">
                <HelpCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="font-semibold text-sm">{item.q}</p>
              </div>
              <p className="text-sm text-muted-foreground pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function CommandsSection() {
  return (
    <div className="space-y-8">
      <Section title="Административные и общие">
        <div className="space-y-0">
          <CommandRow cmd="/town" desc="меню городов: регистрация, просмотр коалиций и информация" />
          <CommandRow cmd="/admins" desc="команда для вызова администрации на сервере" />
          <CommandRow cmd="/renameitem" desc="переименовать предмет в руке" />
          <CommandRow cmd="/autograph" desc="оставить автограф на предмете (защита названия и описания)" />
          <CommandRow cmd="/anon" desc="подписать книгу как неизвестный" />
          <CommandRow cmd="/description" desc="установить описание персонажа (видно при ПКМ)" />
          <CommandRow cmd="/ignore" desc="игнорировать личные сообщения от игрока" />
          <CommandRow cmd="/msgtoggle" desc="выключить личные сообщения" />
          <CommandRow cmd="/chatsettings" desc="настройки чата (скрыть смерти, заходы, достижения)" />
          <CommandRow cmd="/stats" desc="показывает статистику игрока (убийства, смерти, первый заход, количество сессий)" />
          <CommandRow cmd="/premium" desc="вход на сервер без пароля (для владельцев лицензии)" />
          <CommandRow cmd="/online <ник>" desc="показывает, когда игрок был последний раз онлайн" />
          <CommandRow cmd="/onlinetop" desc="топ игроков по наигранному времени" />
          <CommandRow cmd="/afktop" desc="топ игроков по времени в АФК" />
          <CommandRow cmd="/online playtime" desc="посмотреть время игры и количество заходов" />
          <CommandRow cmd="/unban" desc="снять с себя бан (доступно после покупки разбана на сайте доната)" />
          <CommandRow cmd="/unmute" desc="снять с себя мут (доступно после покупки размута на сайте доната)" />
        </div>
      </Section>
      <Section title="РП-команды">
        <div className="space-y-0">
          <CommandRow cmd="/do" desc="совершение действия от 3-го лица" />
          <CommandRow cmd="/try" desc="выдаёт вероятность определённого события" />
          <CommandRow cmd="/me" desc="совершение действия от 1-го лица" />
        </div>
      </Section>
    </div>
  );
}

function CraftsSection() {
  return (
    <div className="space-y-6">
      <Section title="Крафты">
        <div className="space-y-6">
          {[
            { title: "Крафт цветущего аметиста", img: craftFloweringAmethyst },
            { title: "Крафт аметиста", img: craftAmethyst },
            { title: "Крафт чёрного красителя", img: craftBlackDye },
            { title: "Крафт блоков света", img: craftLightBlock },
            { title: "Дополнительный крафт", img: craftExtra1 },
            { title: "Дополнительный крафт", img: craftExtra2 },
            { title: "Дополнительный крафт", img: craftExtra3 },
          ].map((craft, i) => (
            <div key={i}>
              <h4 className="font-semibold text-sm mb-2 text-foreground/80">{craft.title}</h4>
              <WikiImage src={craft.img} alt={craft.title} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Система браков — крафты">
        <p className="text-sm text-muted-foreground mb-3">
          Для использования системы браков необходимо скрафтить одно из следующих предметов:
        </p>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground/80">Обручальное кольцо</h4>
            <WikiImage src={craftRing} alt="Крафт обручального кольца" />
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground/80">Документ о расторжении брака</h4>
            <WikiImage src={craftDivorce} alt="Крафт документа о расторжении брака" />
          </div>
        </div>
      </Section>
    </div>
  );
}

function MechanicsSection() {
  return (
    <div className="space-y-6">
      <UpdateTimer ts={MECHANICS_UPDATED_AT} />

      <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/30">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-primary/15 text-primary flex-shrink-0">
            <Archive className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-foreground text-base">Архив сюжетных механик</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Сюжетные механики прошлых сезонов (аномалии, артефакты, пользовательские предметы из квестовых линий) перенесены в архив и больше не активны на текущем сезоне. Исторические описания сохранены в{" "}
              <a href="https://wireon.gitbook.io/wireon-1" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                официальной вики на GitBook <ExternalLink className="w-3 h-3" />
              </a>.
            </p>
          </div>
        </div>
      </div>

      <Section title="Порталы в Ад">
        <p className="text-sm text-muted-foreground mb-2">
          Стандартное соотношение координат <strong className="text-foreground">1:8</strong> переработано — Нижний мир выступает быстрой транзитной сетью между удалёнными регионами Обычного мира. При входе в портал учитывается направление и привязка пары порталов: парный портал создаётся ровно в точке выхода, а не в случайной координате 1/8.
        </p>
        <p className="text-sm text-muted-foreground">
          Это позволяет городам выстраивать «адские магистрали» — несколько связанных порталов на коротком отрезке в Аду открывают сеть телепортов между удалёнными базами Оверворлда.
        </p>
      </Section>

      <Section title="Кораллы">
        <p className="text-sm text-muted-foreground">
          Все виды кораллов и коралловых блоков на сервере <strong className="text-foreground">не превращаются в мёртвые</strong> при отсутствии воды. Их можно свободно использовать в декоративных постройках на суше — цвет и текстура сохраняются навсегда без необходимости заливать конструкцию водой или ставить блоки рядом с источником.
        </p>
      </Section>

      <Section title="Ник при ПКМ">
        <p className="text-sm text-muted-foreground">
          При нажатии правой кнопкой мыши на игрока отображается его ник и описание персонажа (если задано командой <Cmd>/description</Cmd>).
        </p>
      </Section>

      <Section title="Камнерез и Дерево">
        <p className="text-sm text-muted-foreground">
          Камнерез умеет перерабатывать деревянные блоки — доски, брёвна и производные материалы, что упрощает крафт деревянных конструкций.
        </p>
      </Section>

      <Section title="Улучшенные рамки">
        <p className="text-sm text-muted-foreground">
          Рамки для предметов имеют расширенные настройки: их можно сделать невидимыми и закрепить, чтобы предмет внутри не выпадал при случайном нажатии.
        </p>
      </Section>

      <Section title="Стук в дверь">
        <p className="text-sm text-muted-foreground">
          Нажмите правой кнопкой мыши на закрытую дверь, не открывая её — это воспроизведёт звук стука, слышимый другим игрокам поблизости.
        </p>
      </Section>

      <Section title="Кальян">
        <p className="text-sm text-muted-foreground mb-2">
          Кастомный предмет с анимированной моделью. Ставится как декоративный блок и активируется правым кликом. При активации выпускает облако пара и накладывает на курящего короткий косметический эффект «расслабления» (без боевых бонусов).
        </p>
        <p className="text-xs text-muted-foreground/70 italic">
          Кальян — чисто декоративный/RP-элемент. Использовать его на людных площадях разрешено только с согласия владельца локации.
        </p>
      </Section>

      <Section title="Анонимные книги">
        <p className="text-sm text-muted-foreground mb-3">
          Позволяет подписать созданную книгу как «Неизвестный», скрывая реальный ник создателя. Для этого напишите команду <Cmd>/anon</Cmd> перед подписанием книги.
        </p>
        <WikiImage src={GB_ANON_BOOK} alt="Анонимные книги" />
      </Section>

      <Section title="Система городов">
        <p className="text-sm text-muted-foreground">
          Используйте <Cmd>/town</Cmd>, чтобы открыть меню городов. Команда позволяет создать своё поселение, управлять его параметрами и просматривать список уже существующих городов сервера.
        </p>
      </Section>

      <Section title="Катание на игроках">
        <p className="text-sm text-muted-foreground">
          Если вы наденете <strong>седло в слот шлема</strong>, вы станете «ездовым» игроком — любой желающий сможет запрыгнуть к вам на плечи, нажав <strong>Shift + ПКМ</strong>.
        </p>
      </Section>

      <Section title="Блокировка шаблонов & карт">
        <p className="text-sm text-muted-foreground mb-2">
          Уникальные шаблоны брони (smithing templates) и заполненные карты можно <strong className="text-foreground">запечатать</strong>, чтобы они перестали копироваться через верстак или картограф. Запечатанные предметы сохраняют свои свойства, но превращаются в единичный артефакт — ценный для коллекционеров и торговли.
        </p>
        <ol className="space-y-1 text-sm text-muted-foreground list-decimal list-inside marker:text-primary/60">
          <li>Возьмите шаблон или карту в основную руку.</li>
          <li>Удерживая <strong className="text-foreground">Shift</strong>, нажмите ПКМ по наковальне.</li>
          <li>В открывшемся окне подтвердите запечатывание (потребуется 1 уровень опыта).</li>
        </ol>
        <p className="text-xs text-muted-foreground/70 italic mt-3">
          Действие необратимо. Распечатать предмет не сможет даже администратор.
        </p>
      </Section>

      <Section title="Система браков">
        <p className="text-sm text-muted-foreground mb-2">
          Полноценная RP-система отношений. Чтобы пожениться, нужно скрафтить <strong className="text-foreground">обручальное кольцо</strong> (см. вкладку «Крафты»), вручить его партнёру и обоим подтвердить согласие.
        </p>
        <ul className="space-y-1.5 text-sm text-muted-foreground list-disc list-inside marker:text-primary/60">
          <li><Cmd>/marry &lt;ник&gt;</Cmd> — отправить предложение / подтвердить помолвку.</li>
          <li><Cmd>/marry</Cmd> — телепортация рядом с партнёром (с кулдауном).</li>
          <li><Cmd>/kiss</Cmd> — анимация поцелуя при нахождении рядом с партнёром.</li>
          <li><Cmd>/divorce</Cmd> — расторжение брака; требует «документ о расторжении» (см. крафт).</li>
        </ul>
        <p className="text-xs text-muted-foreground/70 italic mt-3">
          В браке состоят максимум двое игроков. После развода оба получают суточный кулдаун на новую помолвку.
        </p>
      </Section>

      <Section title="Настройка блока света">
        <p className="text-sm text-muted-foreground mb-3">
          Через <strong>Shift + ПКМ</strong> открывается интерфейс регулировки яркости. Блок можно вращать для выбора нужного уровня освещения.
        </p>
        <WikiImage src={GB_LIGHT_GIF} alt="Настройка блока света" />
        <h4 className="font-semibold text-sm mb-2 mt-4 text-foreground/80">Крафт блоков света</h4>
        <WikiImage src={craftLightBlock} alt="Крафт блоков света" />
      </Section>

      <Section title="Отображение мира в Табе">
        <p className="text-sm text-muted-foreground mb-3">
          В списке игроков (Tab) перед ником каждого пользователя пишется текущее измерение через цвет « | »:
        </p>
        <ul className="space-y-1 text-sm mb-4">
          <li><span className="text-green-400 font-semibold">Зелёный</span> — Обычный мир</li>
          <li><span className="text-red-400 font-semibold">Красный</span> — Нижний мир</li>
          <li><span className="text-purple-400 font-semibold">Фиолетовый</span> — Энд</li>
        </ul>
        <WikiImage src={tabWorldImg} alt="Отображение мира в Табе" />
      </Section>

      <Section title="Переработка в котле">
        <p className="text-sm text-muted-foreground mb-3">
          Котёл с водой позволяет мгновенно изменять свойства предметов за счёт траты уровня воды:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><strong className="text-foreground">Медь:</strong> окисляет любые медные блоки и предметы на одну стадию за раз.</li>
          <li><strong className="text-foreground">Земля:</strong> превращает обычный блок земли в грязь.</li>
          <li><strong className="text-foreground">Бетон:</strong> моментально превращает сухой бетон в полноценные блоки бетона.</li>
        </ul>
      </Section>
    </div>
  );
}

function RuleItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
      <span>{children}</span>
    </li>
  );
}

function RuleBlock({ icon: Icon, title, children }: { icon: any; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-card/70 border border-border/50 overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-primary/10 to-transparent border-b border-border/40">
        <div className="p-1.5 rounded-lg bg-primary/15 text-primary">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-foreground">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function RulesSection() {
  return (
    <div className="space-y-6">
      <UpdateTimer ts={RULES_UPDATED_AT} />

      <div className="p-5 rounded-2xl bg-gradient-to-br from-red-500/10 via-card to-amber-500/5 border border-red-500/30">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-red-500/15 text-red-300 flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-foreground text-base">Внимание</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Заходя на сервер Wireon, вы автоматически соглашаетесь со всеми правилами, описанными ниже. <strong className="text-foreground">Незнание правил не освобождает от ответственности.</strong> Администрация оставляет за собой право вносить изменения без отдельного уведомления.
            </p>
          </div>
        </div>
      </div>

      <RuleBlock icon={Shield} title="1. Общие положения">
        <ul className="space-y-2">
          <RuleItem>Все решения администрации и модерации обязательны к исполнению. Спорные ситуации обсуждаются исключительно через апелляцию в Discord.</RuleItem>
          <RuleItem>Администратор и модератор имеют право выдать наказание даже за нарушение, не описанное в правилах напрямую, если оно нарушает дух игры или мешает другим игрокам.</RuleItem>
          <RuleItem>Попытка обойти наказание (мульти-аккаунт, смена IP) приравнивается к более тяжкому нарушению и карается перманентным баном.</RuleItem>
          <RuleItem>Скриншот / видеозапись является достаточным доказательством для подачи жалобы.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={MessageSquare} title="2. Чат и общение">
        <ul className="space-y-2">
          <RuleItem><strong className="text-foreground">Оскорбления, унижения, разжигание конфликтов</strong> в чате и голосовом канале — мут от 1 часа до перманентного.</RuleItem>
          <RuleItem><strong className="text-foreground">Флуд, капс, спам</strong> (более 3 одинаковых сообщений подряд / Caps Lock более 70% сообщения) — мут 30 мин — 24 ч.</RuleItem>
          <RuleItem><strong className="text-foreground">Реклама сторонних серверов / ресурсов</strong>, не связанных с Wireon — перманентный бан.</RuleItem>
          <RuleItem>Распространение личных данных (доксинг), угрозы реальной жизни и здоровью — перманентный бан без права апелляции.</RuleItem>
          <RuleItem>Запрещён обход мата звёздочками, транслитом, заменой букв.</RuleItem>
          <RuleItem>Политические, религиозные и национальные провокации запрещены.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={HammerIcon} title="3. Игровой процесс">
        <ul className="space-y-2">
          <RuleItem><strong className="text-foreground">Гриферство</strong> (порча чужих построек, кража из непривата при отсутствии RP-обоснования) — бан от 3 суток до перманента + откат изменений.</RuleItem>
          <RuleItem><strong className="text-foreground">Использование читов</strong>, X-Ray ресурс-паков, мини-карт с пещерами, killaura, fly-чита — перманентный бан без права апелляции.</RuleItem>
          <RuleItem>Запрещены любые модификации, дающие игровое преимущество. Разрешены: оптимизация (Sodium, Lithium), улучшение интерфейса, шейдеры, базовая мини-карта без рентген-режима.</RuleItem>
          <RuleItem><strong className="text-foreground">Дюпы и эксплуатация багов</strong> — обязаны быть зарепорчены администрации. Использование без репорта — бан + откат.</RuleItem>
          <RuleItem>Намеренное убийство новичков (KOS на спавне) и охота на безоружных без RP-причины — варн / бан.</RuleItem>
          <RuleItem>Ловушки и механизмы, наносящие урон случайным игрокам в публичных местах — запрещены.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={Building2} title="4. Постройки и территория">
        <ul className="space-y-2">
          <RuleItem>Минимальное расстояние между чужими частными постройками — <strong className="text-foreground">100 блоков</strong>, если иное не согласовано с владельцем.</RuleItem>
          <RuleItem>Запрещены постройки с нацистской, экстремистской и порнографической символикой. Содержание 18+ — только в закрытых приватных зонах с согласованием модерации.</RuleItem>
          <RuleItem>Не привязывайте крупные конструкции к чужим постройкам без разрешения.</RuleItem>
          <RuleItem>Заброшенные базы (более 30 дней без активности владельца) могут быть демонтированы администрацией для освобождения территории.</RuleItem>
          <RuleItem>Постройки на ивент-локациях и сюжетных территориях запрещены.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={Users} title="5. Ролевая игра (RP)">
        <ul className="space-y-2">
          <RuleItem><strong className="text-foreground">Метагейминг</strong> (использование внеигровой информации в игре, например данных из Discord-чата) — варн / бан.</RuleItem>
          <RuleItem><strong className="text-foreground">Павергейминг</strong> (заведомо невыполнимые действия в <Cmd>/do</Cmd> и <Cmd>/me</Cmd>) — варн.</RuleItem>
          <RuleItem>Уважайте отыгрыш других игроков. Прерывать чужой RP без причины запрещено.</RuleItem>
          <RuleItem>Использование команды <Cmd>/anon</Cmd> для оскорблений или провокаций приравнивается к нарушению правил чата.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={Coins} title="6. Донат и привилегии">
        <ul className="space-y-2">
          <RuleItem>Все донаты добровольные. <strong className="text-foreground">Возврат средств не производится</strong>, кроме случаев технического сбоя по вине сервера.</RuleItem>
          <RuleItem>Передача, продажа, обмен аккаунта или приобретённых привилегий третьим лицам запрещены и ведут к удалению покупок.</RuleItem>
          <RuleItem>Чарджбэк (отзыв платежа через банк) после получения товара — перманентный бан аккаунта и связанных IP.</RuleItem>
          <RuleItem>Привилегия не освобождает от соблюдения правил и не защищает от наказаний.</RuleItem>
        </ul>
      </RuleBlock>

      <RuleBlock icon={Gavel} title="7. Наказания и апелляции">
        <ul className="space-y-2">
          <RuleItem><strong className="text-foreground">Варн</strong> — предупреждение. 3 варна = бан на 3 суток.</RuleItem>
          <RuleItem><strong className="text-foreground">Мут</strong> — запрет писать в чат от 30 мин до перманента.</RuleItem>
          <RuleItem><strong className="text-foreground">Кик</strong> — выброс с сервера; не блокирует повторный заход.</RuleItem>
          <RuleItem><strong className="text-foreground">Бан</strong> — блокировка аккаунта от 1 часа до перманента в зависимости от тяжести и истории нарушений.</RuleItem>
          <RuleItem>Апелляция подаётся в Discord-канале «жалобы и апелляции» с указанием ника, даты, причины наказания и аргументов.</RuleItem>
          <RuleItem>Размут и разбан также можно приобрести на странице доната, если нарушение не входит в список «без права апелляции».</RuleItem>
        </ul>
      </RuleBlock>

      <div className="text-center text-xs text-muted-foreground/60 pt-2">
        Полная версия и история изменений — на{" "}
        <a href="https://wireon.gitbook.io/wireon-1" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
          GitBook <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

function Season1Section() {
  return (
    <div className="space-y-8">
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm text-muted-foreground italic">
        К сожалению, видео прохождения сюжетных локаций с 1-го сезона нет. Тем не менее, у нас есть что показать!
      </div>

      <Section title="Начало — Сектор С">
        <WikiImage src={s1img16} caption="Обсерватория — Сектор С" />
        <p className="text-sm text-muted-foreground leading-relaxed">
          В начале сезона на спавне был обнаружен исследователь, отправившийся на северо-запад в поисках чего-то, слухи о чём лично слышал. В этом направлении была найдена заброшенная обсерватория. Из уцелевших дневников сотрудников выяснилось, что объект — лишь часть сети комплексов, занимавшихся изучением и стабилизацией энергии.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <WikiImage src={s1img14} caption="Сектор С — вид снаружи" />
          <WikiImage src={s1img15} caption="Строение Сектора С" />
        </div>
      </Section>

      <Section title="И тогда начались исследования">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Исследовательская группа предприняла попытку самостоятельной дешифровки найденных карт. После серии неудачных тестов был получен сложный шифр, который не удалось разгадать, а связь с основным персонажем, Уникумом — на время прервалась.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mt-2">
          Из изученных документов стало известно о существовании различных секторов и главного корпуса. Основная цель миссии — выяснить причины запустения объектов и местонахождение людей. Позже Уникум был обнаружен в обустроенном штабе, где с помощью радиосигналов ему удалось отследить местоположение Корпуса Б. После этапа подготовки экспедиция выдвинулась к указанным координатам.
        </p>
      </Section>

      <Section title="Расследование — Сектор Б">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Исследователи обнаружили массивное заброшенное здание, которое на первый взгляд казалось пустым и незначимым. Основной вход в комплекс был заблокирован — единственным путём внутрь стала лифтовая шахта. Спустившись по цепям на нижние уровни, игроки осознали реальный масштаб объекта и подтвердили его важность для расследования.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <WikiImage src={s1img5} caption="Комната с экспериментальными разработками" />
          <WikiImage src={s1img4} caption="Центральный реактор сектора" />
          <WikiImage src={s1img3} caption="Холл, развилки и вход" />
        </div>
        <WikiImage src={s1img2} />
        <WikiImage src={s1img7} />
        <WikiImage src={s1img8} />
      </Section>

      <Section title="Сектор Б — Запуск систем">
        <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside marker:text-primary/60">
          <li>Для доступа к архивам потребовалось восстановить электроснабжение комплекса и запустить компьютеры.</li>
          <li>В процессе восстановления был устранён ряд критических поломок, включая настройку стабилизаторов напряжения и ремонт узлов в лифтовых шахтах.</li>
          <li>Основной генератор вышел из строя почти сразу после запуска — комплекс перевели на питание от экспериментального ядра.</li>
          <li>После длительной подготовки выяснилось, что замок двери в архивы окончательно заклинило, а спустя несколько дней экспериментальное ядро сдетонировало, что привело к разрушению части корпуса.</li>
        </ul>
        <WikiImage src={s1img6} caption="Сектор Б изнутри" />
      </Section>

      <Section title="Сектор Б: Последствия взрыва">
        <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside marker:text-primary/60">
          <li>После детонации ядра корпус стал радиоактивным, что вынудило игроков разработать и использовать защитные костюмы для дальнейшего изучения объекта.</li>
          <li>Взрывная волна выбила заклинившие двери в архивы, открыв доступ к ранее заблокированным данным.</li>
          <li>Перед переходом к архивам игроки смогли повысить уровень своих карт доступа в центральной комнате управления Сектора Б.</li>
          <li>Основная группа исследователей отправилась вглубь архивов для поиска уцелевших документов.</li>
        </ul>
      </Section>

      <Section title="Поиск Корпуса А">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Из найденных в архиве данных удалось получить сведения о Корпусе А, однако их оказалось недостаточно для точного определения координат. В документах упоминалась сеть радиовышек, связывающая главный объект с остальными секторами. Для перехвата сигналов и поиска пути к Корпусу А игроки возвели собственную радиовышку.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <WikiImage src={s1img9} caption="Заснеженная местность" />
          <WikiImage src={s1img10} caption="Снежное строение" />
        </div>
        <WikiImage src={s1img11} caption="Радиовышка" />
      </Section>

      <Section title="Корпус А — Главный объект">
        <p className="text-sm text-muted-foreground leading-relaxed">
          После недели поисков и прохождения через четыре промежуточные сюжетные локации (радиовышки) игроки смогли запеленговать нужный сигнал. После долгих поисков в заснеженных высокогорьях экспедиция наконец достигла цели. Корпус А оказался огромным заснеженным комплексом, скрывающим в себе передовые технологии. Даже само проникновение внутрь стало испытанием: на дешифровку и открытие входных ворот ушло несколько часов реального времени.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mt-3">
          Внутри комплекс поразил своими масштабами. Из-за гигантских размеров и строгой планировки игроки регулярно сбивались с пути. Весь процесс занял около недели и был разделён на три ключевых этапа:
        </p>
        <div className="mt-3 space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p><strong className="text-foreground">1 этаж — Административно-жилой сектор.</strong> Офисы, столовая, алхимические лаборатории и зоны с повышенным уровнем секретности: серверная, радиоотсек, кабинеты руководства. Только на то, чтобы пробиться к лифтам на второй этаж, ушло более 7 часов непрерывной работы.</p>
          <p><strong className="text-foreground">2 этаж — Архивы и системы жизнеобеспечения.</strong> Проход блокировали экстремально низкие температуры. Экспедицию пришлось приостановить на сутки, пока не нашли чертежи и не скрафтили утеплённые радиационные костюмы. Среди сотен документов была найдена уникальная книга с письмом, адресованным лично Уникуму от его старого друга. В ней лежала ключ-карта наивысшего — «чёрного» — уровня доступа. Письмо призывало Уникума закончить некое «общее дело», спрятанное на самом нижнем ярусе.</p>
          <p><strong className="text-foreground">3 этаж — Исследовательский центр.</strong> Финальная точка маршрута, где корпорация проводила эксперименты с частицами. Пробившись через последние заслоны с помощью чёрной карты, игроки обнаружили венец разработок комплекса — действующую установку Портала.</p>
        </div>
        <WikiImage src={s1img12} caption="Архивная библиотека" />
      </Section>

      <Section title="Финал: Проект «Паутина 137»">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Спустя несколько дней работы на третьем этаже игроки запустили проект «Паутина 137». Между двумя массивными поршнями начала скапливаться колоссальная энергия, что привело к автоматической активации протокола безопасности «Выход есть». Многотонные двери исследовательского отсека герметично закрылись, чтобы изолировать потенциальную угрозу из портала от внешнего мира.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mt-3">
          В этот критический момент в зале управления появился Уникум. В ходе своего пятиминутного монолога он раскрыл истинные мотивы:
        </p>
        <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside marker:text-primary/60 mt-2">
          <li><strong className="text-foreground">Использование игроков:</strong> Уникум признался, что использовал игроков исключительно для поиска и активации портала — хотя игроки точно так же использовали его.</li>
          <li><strong className="text-foreground">История вируса:</strong> ранее портал уже был открыт, что привело к глобальной катастрофе — вирус, к которому у землян не было иммунитета, уничтожил большую часть человечества.</li>
          <li><strong className="text-foreground">Трагедия персонажа:</strong> из-за случайного повреждения защитного костюма во время тестов (кто-то из игроков задел его у рабочего места) Уникум получил смертельную дозу радиации.</li>
        </ul>
        <p className="text-sm text-muted-foreground leading-relaxed mt-3">
          Заявив, что больше не видит смысла в своём существовании и что «последствия есть всегда», Уникум прыгнул в работающий портал вместе со взрывчаткой. Мощный взрыв дестабилизировал установку, которая затянула всех присутствующих игроков в неизвестность. Сезон завершился перемещением персонажей в полную темноту.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <WikiImage src={s1img1} caption="Активация портала" />
          <WikiImage src={s1img13} caption="Взрыв установки" />
        </div>
      </Section>

      <Section title="Техническое примечание">
        <p className="text-sm text-muted-foreground leading-relaxed italic">
          Техническая сторона сезона была крайне насыщена уникальными решениями. К сожалению, из-за отсутствия качественных записей процесса прохождения и работы систем мы не можем прикрепить видеодемонстрацию этих механик. Также учтите, что данное описание охватывает лишь 10–20% реального геймплея — большинство событий и нюансов сжато для удобства чтения. На самом сервере объём контента, проработка механик и накал эмоций были в разы масштабнее. В том числе локации — это нечто.
        </p>
      </Section>
    </div>
  );
}

function SearchResults({ query, onSelect }: { query: string; onSelect: (id: SectionId) => void }) {
  const words = useMemo(() => tokens(query), [query]);

  const results = useMemo(() => {
    if (!words.length) return [];
    return SEARCH_INDEX
      .map(item => {
        const haystackTitle = item.title.toLowerCase();
        const haystackContent = item.content.toLowerCase();
        let score = 0;
        let matchedAny = false;
        for (const w of words) {
          let titleHits = 0;
          let contentHits = 0;
          let pos = 0;
          while ((pos = haystackTitle.indexOf(w, pos)) >= 0) { titleHits++; pos += w.length; }
          pos = 0;
          while ((pos = haystackContent.indexOf(w, pos)) >= 0) { contentHits++; pos += w.length; }
          if (titleHits || contentHits) matchedAny = true;
          score += titleHits * 5 + contentHits;
        }
        return { item, score, matched: matchedAny };
      })
      .filter(r => r.matched)
      .sort((a, b) => b.score - a.score);
  }, [words]);

  if (!query.trim()) return null;

  return (
    <div className="mb-6">
      {results.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm">Ничего не найдено по запросу «{query}»</div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground mb-3">Найдено совпадений: {results.length}</p>
          {results.map((r, i) => {
            const section = SECTIONS.find(s => s.id === r.item.section)!;
            const sn = snippet(r.item.content, words, 70);
            return (
              <button key={i} onClick={() => onSelect(r.item.section)}
                className="w-full flex items-start gap-3 p-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-all text-left group">
                <section.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    <Highlight text={r.item.title} words={words} />
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    <Highlight text={sn} words={words} />
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground/60 mt-1">{section.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Wiki() {
  const [active, setActive] = useState<SectionId>("useful");
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  function handleSelect(id: SectionId) {
    setActive(id);
    setSearch("");
    setIsSearching(false);
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <div className="text-center mb-8 space-y-2">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Вики Wireon
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <a href="https://wireon.gitbook.io/wireon-1" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-2 border-primary/30 hover:bg-primary/10">
              <ExternalLink className="w-4 h-4" />
              Официальная вики на GitBook
            </Button>
          </a>
        </motion.div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          placeholder="Поиск… (Ctrl+K)"
          value={search}
          onChange={e => { setSearch(e.target.value); setIsSearching(!!e.target.value); }}
          onKeyDown={e => { if (e.key === "Escape") { setSearch(""); setIsSearching(false); } }}
          className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-card border border-border/60 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 text-sm placeholder:text-muted-foreground transition-colors"
          data-testid="wiki-search"
        />
        {search && (
          <button onClick={() => { setSearch(""); setIsSearching(false); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isSearching ? (
        <SearchResults query={search} onSelect={handleSelect} />
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mb-8">
            {SECTIONS.map(s => (
              <button key={s.id} onClick={() => setActive(s.id)} data-testid={`btn-wiki-tab-${s.id}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${active === s.id ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(139,92,246,0.4)]" : "bg-card border-border/50 hover:border-primary/40 hover:bg-primary/5 text-foreground"}`}>
                <s.icon className="w-4 h-4" />
                {s.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }}>
              {active === "useful" && <UsefulSection />}
              {active === "commands" && <CommandsSection />}
              {active === "crafts" && <CraftsSection />}
              {active === "mechanics" && <MechanicsSection />}
              {active === "rules" && <RulesSection />}
              {active === "season1" && <Season1Section />}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
