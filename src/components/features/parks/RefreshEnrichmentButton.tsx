"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { useLocale } from "@/components/i18n/LocaleProvider";

export function RefreshEnrichmentButton() {
  const router = useRouter();
  const { t } = useLocale();
  const [isPending, startTransition] = useTransition();
  const [refreshMinutes, setRefreshMinutes] = useState("0");
  useEffect(() => {
    const stored = window.localStorage.getItem("ridetracker_refresh_minutes");
    if (stored === "5" || stored === "15") setRefreshMinutes(stored);
  }, []);
  useEffect(() => {
    if (refreshMinutes === "0") return;
    const interval = window.setInterval(() => router.refresh(), Number(refreshMinutes) * 60_000);
    return () => window.clearInterval(interval);
  }, [refreshMinutes, router]);
  function updateRefreshMinutes(value: string): void {
    setRefreshMinutes(value);
    window.localStorage.setItem("ridetracker_refresh_minutes", value);
  }

  return <div className="flex flex-wrap items-center gap-2"><select aria-label={t("parks.autoRefreshLabel")} className="min-h-10 rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 text-xs text-slate-300" onChange={(event) => updateRefreshMinutes(event.target.value)} value={refreshMinutes}><option value="0">{t("parks.autoRefreshOff")}</option><option value="5">{t("parks.autoRefresh5")}</option><option value="15">{t("parks.autoRefresh15")}</option></select><button type="button" onClick={() => startTransition(() => router.refresh())} disabled={isPending} className="min-h-10 rounded-xl border border-cyan-400/40 px-3 py-2 text-xs font-bold text-cyan-300 disabled:cursor-wait disabled:opacity-60">{isPending ? t("parks.refreshingEnrichment") : t("parks.refreshEnrichment")}</button></div>;
}
