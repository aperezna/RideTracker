"use client";

import { startTransition, useOptimistic, useState, useTransition } from "react";
import { toggleRideFavorite } from "@/actions/ride.actions";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { submitRideCheckIn } from "@/core/offline/ride-checkin-queue";
import { categoryTranslationKey, preferredRowLabel, translate } from "@/core/i18n/translations";
import type { VisitRideData } from "@/core/domain/park-views";

type OptimisticState = { lapCount: number; checkInCount: number };
type OptimisticAction = { type: "lap"; delta: number } | { type: "check-in"; lapCount: number };

function reducer(state: OptimisticState, action: OptimisticAction): OptimisticState {
  if (action.type === "lap") return { ...state, lapCount: Math.max(1, state.lapCount + action.delta) };
  return { lapCount: 1, checkInCount: state.checkInCount + 1 };
}

export function QuickRideCheckinCard({ visitDayId, ride }: { visitDayId: string; ride: VisitRideData }) {
  const [state, dispatch] = useOptimistic<OptimisticState, OptimisticAction>({ lapCount: Math.max(1, ride.lapCount || 1), checkInCount: ride.checkInCount }, reducer);
  const [isPending, startTransitionForAction] = useTransition();
  const [delivery, setDelivery] = useState<"idle" | "queued" | "synced">("idle");
  const [favorite, setFavorite] = useState(ride.favorite);
  const { locale } = useLocale();

  function changeLaps(delta: number): void { startTransition(() => dispatch({ type: "lap", delta })); }

  function checkIn(): void {
    const lapCount = state.lapCount;
    startTransitionForAction(async () => {
      const result = await submitRideCheckIn({ visitDayId, rideId: ride.id, status: "RIDDEN", lapCount, rowUsed: null, notes: null });
      dispatch({ type: "check-in", lapCount });
      setDelivery(result.status);
    });
  }

  function toggleFavorite(): void {
    const next = !favorite;
    setFavorite(next);
    startTransitionForAction(() => toggleRideFavorite(ride.id, next));
  }

  return <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"><div className="flex items-start justify-between gap-3"><div><h2 className="font-semibold text-slate-100">{ride.name}</h2><p className="mt-1 text-xs uppercase tracking-wider text-slate-500">{translate(locale, categoryTranslationKey(ride.category))} · {preferredRowLabel(locale, ride.preferredRow)}</p></div><div className="flex items-center gap-2"><button type="button" aria-pressed={favorite} aria-label={translate(locale, "visits.toggleFavorite", { ride: ride.name })} onClick={toggleFavorite} className={`min-h-10 min-w-10 rounded-lg border text-lg ${favorite ? "border-amber-300/60 text-amber-300" : "border-slate-700 text-slate-500"}`}>★</button><span className="text-xs text-cyan-300">{translate(locale, "visits.checkIns", { count: state.checkInCount })}</span></div></div><div className="mt-5 flex items-center gap-3"><div className="flex items-center rounded-xl border border-slate-700 bg-slate-950"><button type="button" aria-label={translate(locale, "visits.decreaseLaps", { ride: ride.name })} onClick={() => changeLaps(-1)} className="min-h-11 min-w-11 text-xl text-slate-300">−</button><span aria-live="polite" className="min-w-10 text-center font-mono text-lg text-amber-300">{state.lapCount}</span><button type="button" aria-label={translate(locale, "visits.increaseLaps", { ride: ride.name })} onClick={() => changeLaps(1)} className="min-h-11 min-w-11 text-xl text-slate-300">+</button></div><button type="button" onClick={checkIn} disabled={isPending} className="min-h-11 flex-1 rounded-xl bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950">{translate(locale, "visits.checkIn")}</button></div>{delivery !== "idle" && <p className="mt-3 text-xs text-amber-200">{translate(locale, delivery === "queued" ? "offline.saved" : "offline.synced")}</p>}</article>;
}
