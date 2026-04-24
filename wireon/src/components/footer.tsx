import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto px-4 py-8 md:px-8 text-center text-sm text-muted-foreground">
        <p className="mb-2">© {currentYear} Wireon. {t.footer.copyright}</p>
        <p className="mb-6">
          {t.footer.owner}: UnikumM | {t.footer.official_discord}: discord.com/invite/wireon | Telegram: t.me/wireon_su
        </p>
        <p className="opacity-70 text-xs max-w-2xl mx-auto">
          {t.footer.fan_disclaimer}
          <br />
          {t.footer.rights_belong} © {currentYear} Wireon. {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
