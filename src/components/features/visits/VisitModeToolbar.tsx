import Link from "next/link";
import { getRequestLocale } from "@/core/i18n/server";
import { translate } from "@/core/i18n/translations";
import type { VisitDayData } from "@/core/domain/park-views";

export async function VisitModeToolbar({ visit }: { visit: VisitDayData }) {
  const locale = await getRequestLocale();
  const favorites = visit.rides.filter((ride) => ride.favorite).length;
  const remaining = visit.rides.filter((ride) => ride.checkInCount === 0).length;
  return <section className="rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">{translate(locale, "visits.modeTitle")}</p><p className="mt-1 text-sm text-slate-300">{translate(locale, "visits.modeDescription")}</p></div><Link href={`/parks/${visit.parkId}`} className="rounded-lg border border-cyan-300/40 px-3 py-2 text-xs font-bold text-cyan-200">{translate(locale, "visits.openPark")}</Link></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-slate-950/60 p-3"><p className="text-xs text-slate-500">{translate(locale, "visits.favoriteRides")}</p><p className="mt-1 text-xl font-bold text-amber-300">{favorites}</p></div><div className="rounded-xl bg-slate-950/60 p-3"><p className="text-xs text-slate-500">{translate(locale, "visits.nextRides")}</p><p className="mt-1 text-xl font-bold text-cyan-300">{remaining}</p></div></div></section>;
}
