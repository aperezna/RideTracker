"use client";

import { useState, useTransition } from "react";
import { updateWaitTimeAlert } from "@/actions/ride.actions";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { WaitTimeAlert } from "@/core/db/repositories";

export function WaitTimeAlertControl({ rideId, alert }: { rideId: string; alert: WaitTimeAlert | null }) {
  const { t } = useLocale();
  const [threshold, setThreshold] = useState(String(alert?.thresholdMinutes ?? 20));
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  function save(enabled: boolean): void {
    setMessage("");
    startTransition(async () => {
      try {
        await updateWaitTimeAlert({ rideId, thresholdMinutes: enabled ? Number(threshold) : null });
        setMessage(t("ride.alertSaved"));
      } catch {
        setMessage(t("ride.alertSaveFailed"));
      }
    });
  }
  return <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/50 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold">{t("ride.alertTitle")}</p><p className="mt-1 text-xs text-slate-400">{t("ride.alertDescription")}</p></div><div className="flex items-center gap-2"><input aria-label={t("ride.alertThreshold")} className="w-20 rounded-lg bg-slate-900 px-3 py-2 text-sm" min="5" max="240" onChange={(event) => setThreshold(event.target.value)} type="number" value={threshold} /><span className="text-xs text-slate-400">{t("parks.minutes", { count: Number(threshold) || 0 })}</span><button className="rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50" disabled={pending} onClick={() => save(true)} type="button">{t("ride.alertEnable")}</button>{alert?.enabled ? <button className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 disabled:opacity-50" disabled={pending} onClick={() => save(false)} type="button">{t("ride.alertDisable")}</button> : null}</div></div>{alert?.lastTriggeredAt ? <p className="mt-3 text-xs text-emerald-300">{t("ride.alertTriggered", { minutes: alert.lastTriggeredWaitMinutes ?? alert.thresholdMinutes })}</p> : null}{message ? <p className="mt-3 text-xs text-slate-300" role="status">{message}</p> : null}</section>;
}
