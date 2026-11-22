"use client";

import { useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

export function BackupCenter() {
  const { t } = useLocale();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function download(): Promise<void> {
    const response = await fetch("/api/backup");
    if (!response.ok) {
      setMessage(t("backup.downloadFailed"));
      return;
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ridetracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage(t("backup.downloaded"));
  }
  async function restore(): Promise<void> {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setMessage(t("backup.chooseFile"));
      return;
    }
    if (!window.confirm(t("backup.confirm"))) return;
    setPending(true);
    setMessage("");
    try {
      const backup = JSON.parse(await file.text());
      const response = await fetch("/api/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ backup, confirm: true }) });
      setMessage(response.ok ? t("backup.restored") : t("backup.restoreFailed"));
    } catch {
      setMessage(t("backup.restoreFailed"));
    } finally {
      setPending(false);
    }
  }
  return <section className="mt-6 rounded-2xl border border-amber-400/30 bg-slate-900/70 p-5"><h2 className="text-xl font-bold">{t("backup.title")}</h2><p className="mt-2 text-sm text-slate-400">{t("backup.description")}</p><div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" onClick={download} className="rounded-lg bg-amber-300 px-3 py-2 text-sm font-bold text-slate-950">{t("backup.download")}</button><input ref={fileRef} accept="application/json" className="max-w-full text-sm text-slate-300" type="file" /><button type="button" disabled={pending} onClick={restore} className="rounded-lg border border-amber-300/50 px-3 py-2 text-sm font-bold text-amber-200 disabled:opacity-50">{pending ? t("backup.restoring") : t("backup.restore")}</button></div>{message ? <p className="mt-3 text-sm text-slate-300" role="status">{message}</p> : null}</section>;
}
