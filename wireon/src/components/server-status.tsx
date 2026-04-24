import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Server, Activity, Copy, Check, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";

interface ServerStatusData {
  online: boolean;
  players?: { online: number; max: number };
  version?: { name_clean: string };
  motd?: { clean: string };
  icon?: string;
}

export default function ServerStatus() {
  const [status, setStatus] = useState<ServerStatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const { toast } = useToast();
  const { t } = useI18n();
  const [copiedIp, setCopiedIp] = useState<string | null>(null);

  const fetchStatus = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const ts = Date.now();
      const response = await fetch(
        `https://api.mcstatus.io/v2/status/java/mc.wireon.su?_=${ts}`,
        { cache: "no-store" }
      );
      const data = await response.json();
      setStatus(data);
      setError(false);
      if (isManual) {
        toast({
          title: data.online ? t.status.online : t.status.offline,
          description: data.online && data.players
            ? `${data.players.online} / ${data.players.max} · ${t.status.players}`
            : t.status.offline_msg,
        });
      }
    } catch (err) {
      setError(true);
      if (isManual) {
        toast({ title: t.status.load_error, variant: "destructive" });
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(() => fetchStatus(), 60000);
    return () => clearInterval(interval);
  }, []);

  const copyIp = (ip: string) => {
    navigator.clipboard.writeText(ip);
    setCopiedIp(ip);
    toast({
      title: t.status.ip_copied,
      description: t.status.ip_copied_desc.replace("{ip}", ip),
    });
    setTimeout(() => setCopiedIp(null), 2000);
  };

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm relative group" data-testid="server-status-card">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            {t.status.title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchStatus(true)}
              disabled={refreshing}
              className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground disabled:opacity-50"
              data-testid="btn-refresh-status"
              aria-label="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
            {loading ? (
              <Skeleton className="h-6 w-20 rounded-full" />
            ) : status?.online ? (
              <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white shadow-[0_0_10px_rgba(34,197,94,0.5)] gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse inline-block" />
                {t.status.online}
              </Badge>
            ) : (
              <Badge variant="destructive">{t.status.offline}</Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 relative z-10">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : error || !status ? (
          <div className="text-center text-muted-foreground py-4">{t.status.load_error}</div>
        ) : (
          <>
            {status.online && (
              <motion.div
                key={`${status.players?.online}-${status.players?.max}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-3"
              >
                <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-background/50 border border-border/50">
                  <Users className="w-5 h-5 text-primary mb-1.5" />
                  <span className="text-2xl font-bold">
                    {status.players?.online ?? 0}
                    <span className="text-sm font-normal text-muted-foreground"> / {status.players?.max ?? 0}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">{t.status.players}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-background/50 border border-border/50">
                  <Activity className="w-5 h-5 text-primary mb-1.5" />
                  <span className="text-sm font-bold text-center leading-tight">Java</span>
                  <span className="text-xs text-muted-foreground text-center">1.21.10 – 1.21.11</span>
                </div>
              </motion.div>
            )}

            {!status.online && (
              <div className="text-center py-3 text-muted-foreground text-sm">{t.status.offline_msg}</div>
            )}

            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">{t.status.ip_addresses}</div>
              <div className="space-y-2">
                {["mc.wireon.su", "mc.wireon.pro"].map((ip) => (
                  <button
                    key={ip}
                    onClick={() => copyIp(ip)}
                    data-testid={`btn-copy-ip-${ip}`}
                    className="w-full flex items-center justify-between p-3 rounded-md bg-secondary/50 hover:bg-secondary border border-border/50 transition-colors group/btn"
                  >
                    <span className="font-mono text-sm group-hover/btn:text-primary transition-colors">{ip}</span>
                    {copiedIp === ip ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {status.online && status.motd?.clean && (
              <div className="text-xs text-center text-muted-foreground italic border-t border-border/50 pt-3">
                {status.motd.clean.split("\n").map((line, i) => <div key={i}>{line}</div>)}
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
