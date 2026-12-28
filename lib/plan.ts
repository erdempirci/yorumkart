// Deneme süresi ve abonelik durumu. Ödeme altyapısı (iyzico) gelene kadar abonelik,
// `npm run aktif-et` betiğiyle elle uzatılır; panel bu duruma göre kilitlenir.

export const TRIAL_DAYS = 14;

export type PlanState = "trial" | "active" | "expired";
export type PlanStatus = { state: PlanState; daysLeft: number; until: Date };

type PlanFields = { created_at: string; trial_ends_at: string | null; paid_until: string | null };

/** SQLite "YYYY-MM-DD HH:MM:SS" (UTC) metnini Date'e çevirir. */
export function parseSqlDate(v: string): Date {
  return new Date(v.includes("T") ? v : v.replace(" ", "T") + "Z");
}

export function trialEnd(b: Pick<PlanFields, "created_at" | "trial_ends_at">): Date {
  if (b.trial_ends_at) return parseSqlDate(b.trial_ends_at);
  return new Date(parseSqlDate(b.created_at).getTime() + TRIAL_DAYS * 86400000);
}

export function planStatus(b: PlanFields, now: Date = new Date()): PlanStatus {
  const days = (d: Date) => Math.max(0, Math.ceil((d.getTime() - now.getTime()) / 86400000));
  if (b.paid_until) {
    const paid = parseSqlDate(b.paid_until);
    if (paid > now) return { state: "active", daysLeft: days(paid), until: paid };
  }
  const t = trialEnd(b);
  if (t > now) return { state: "trial", daysLeft: days(t), until: t };
  return { state: "expired", daysLeft: 0, until: t };
}

export function canUseFeatures(b: PlanFields, now?: Date) {
  return planStatus(b, now).state !== "expired";
}

/** Aboneliği `months` ay uzatır: bitmemişse bitiş tarihinden, bitmişse bugünden itibaren. */
export function extendPaidUntil(current: string | null, months: number, now: Date = new Date()): Date {
  const start = current && parseSqlDate(current) > now ? parseSqlDate(current) : now;
  const d = new Date(start);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d;
}

export function toSqlDate(d: Date) {
  return d.toISOString().slice(0, 19).replace("T", " ");
}
