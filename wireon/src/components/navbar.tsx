import { Link, useLocation } from "wouter";
import { useTheme, Theme } from "@/hooks/use-theme";
import { useI18n, SELECTABLE_LANGS } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Palette, Menu, X, Globe } from "lucide-react";
import { useState } from "react";

const THEMES: { id: Theme; name: string }[] = [
  { id: "dark", name: "Dark" },
  { id: "dark-purple", name: "Dark Purple" },
  { id: "dark-blue", name: "Dark Blue" },
  { id: "dark-green", name: "Dark Green" },
  { id: "dark-red", name: "Dark Red" },
  { id: "dark-orange", name: "Dark Orange" },
  { id: "dark-teal", name: "Dark Teal" },
  { id: "light-purple", name: "Light Purple" },
  { id: "light-blue", name: "Light Blue" },
  { id: "light-green", name: "Light Green" },
  { id: "light-pink", name: "Light Pink" },
  { id: "minecraft", name: "Minecraft" },
  { id: "neon-cyber", name: "Neon Cyber" },
  { id: "frostpunk", name: "Frostpunk" },
  { id: "dark-fantasy", name: "Dark Fantasy" },
  { id: "japanese", name: "Japanese" },
];

function LanguageMenu() {
  const { lang, setLang, t } = useI18n();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="btn-language">
          <Globe className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel className="text-xs">{t.lang.label}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {SELECTABLE_LANGS.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onClick={() => setLang(l.code)}
            className={lang === l.code ? "bg-primary/10 text-primary font-bold" : ""}
            data-testid={`lang-${l.code}`}
          >
            <span className="mr-2">{l.flag}</span>
            {l.native}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {THEMES.map((tm) => (
          <DropdownMenuItem
            key={tm.id}
            onClick={() => setTheme(tm.id)}
            className={theme === tm.id ? "bg-primary/10 text-primary font-bold" : ""}
          >
            {tm.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/wiki", label: t.nav.wiki },
    { href: "/donate", label: t.nav.donate },
    { href: "/team", label: t.nav.team },
    { href: "/reviews", label: t.nav.reviews },
    { href: "/brewery", label: t.nav.brewery },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]">
            WIREON
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-1 ml-2">
            <LanguageMenu />
            <ThemeMenu />
          </div>
        </div>

        <div className="md:hidden flex items-center gap-1">
          <LanguageMenu />
          <ThemeMenu />
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-2 py-2 text-lg font-medium transition-colors hover:text-primary ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
