"use client";

import { useMemo } from "react";

import { filterWaitTimeHistory, summarizeWaitTimeHistory, type WaitTimeHistoryRecord } from "@/core/domain/wait-time-history";
import { translate, type Locale } from "@/core/i18n/translations";

type WaitTimeHistoryChartProps = { locale: Locale; observations: Array<WaitTimeHistoryRecord & { source: string; isOpen: boolean | null; observedAt: string }> };

export function WaitTimeHistoryChart({ locale, observations }: WaitTimeHistoryChartProps) {
  const weeklyObservations = useMemo(() => filterWaitTimeHistory(observations, "7d"), [observations]);
  const displayedObservations = useMemo(() => weeklyObservations.slice(-10), [weeklyObservations]);
  const summary = useMemo(() => summarizeWaitTimeHistory(weeklyObservations), [weeklyObservations]);
  const maxWait = Math.max(...weeklyObservations.map((observation) => observation.waitMinutes ?? 0), 1);
  const dateLocale = locale === "es" ? "es-ES" : "en-US";
  const formatWait = (wait: number | null) => wait === null ? translate(locale, "ride.waitHistoryNoWait") : translate(locale, "ride.waitHistoryMinutes", { count: wait });

  return <section className="mx-auto mt-6 max-w-5xl rounded-2xl border border-slate-800 bg-slate-900/70 p-5"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">{translate(locale, "ride.waitHistory")}</p><h2 className="mt-1 text-xl font-bold">{translate(locale, "ride.waitHistoryDescription")}</h2><p className="mt-2 text-xs text-slate-500">{translate(locale, "ride.waitHistoryLastWeek")}</p></div>{weeklyObservations.length === 0 ? <p className="mt-4 text-sm text-slate-400">{translate(locale, "ride.waitHistoryEmpty")}</p> : <><div className="mt-5 grid grid-cols-3 gap-3"><div className="rounded-xl bg-slate-950/60 p-3"><p className="text-xs uppercase tracking-wider text-slate-500">{translate(locale, "ride.waitHistoryAverage")}</p><p className="mt-1 font-semibold text-slate-100">{formatWait(summary.average)}</p></div><div className="rounded-xl bg-slate-950/60 p-3"><p className="text-xs uppercase tracking-wider text-slate-500">{translate(locale, "ride.waitHistoryMinimum")}</p><p className="mt-1 font-semibold text-emerald-300">{formatWait(summary.minimum)}</p></div><div className="rounded-xl bg-slate-950/60 p-3"><p className="text-xs uppercase tracking-wider text-slate-500">{translate(locale, "ride.waitHistoryMaximum")}</p><p className="mt-1 font-semibold text-rose-300">{formatWait(summary.maximum)}</p></div></div><div className="mt-6"><p className="mb-3 text-xs uppercase tracking-wider text-slate-500">{translate(locale, "ride.waitHistoryLastConnections")}</p><div className="space-y-3">{displayedObservations.map((observation) => { const width = observation.waitMinutes === null ? 0 : Math.max((observation.waitMinutes / maxWait) * 100, 5); return <div key={`${observation.source}-${observation.observedAt}`} className="grid gap-2 sm:grid-cols-[9rem_1fr_auto] sm:items-center"><div className="text-xs text-slate-400"><p>{new Intl.DateTimeFormat(dateLocale, { dateStyle: "short", timeStyle: "short" }).format(new Date(observation.observedAt))}</p><p className="text-slate-500">{observation.source}</p></div><div className="h-3 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-violet-400" style={{ width: `${width}%` }} /></div><div className="text-right text-sm font-semibold text-slate-200">{formatWait(observation.waitMinutes)}<span className="ml-2 text-xs font-normal text-slate-500">{observation.isOpen === false ? translate(locale, "ride.waitHistoryClosed") : translate(locale, "ride.waitHistoryOpen")}</span></div></div>; })}</div></div></>}</section>;
}
