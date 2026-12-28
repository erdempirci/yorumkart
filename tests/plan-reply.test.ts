import { describe, expect, it } from "vitest";
import { canUseFeatures, extendPaidUntil, planStatus, toSqlDate, TRIAL_DAYS } from "../lib/plan";
import { detectTopics, draftReplies } from "../lib/reply";

const now = new Date("2026-12-28T10:00:00Z");

describe("planStatus", () => {
  it("counts trial from created_at when trial_ends_at is missing (old accounts)", () => {
    const p = planStatus({ created_at: "2026-12-20 10:00:00", trial_ends_at: null, paid_until: null }, now);
    expect(p.state).toBe("trial");
    expect(p.daysLeft).toBe(TRIAL_DAYS - 8);
  });
  it("expires after the trial and locks features", () => {
    const b = { created_at: "2026-11-01 10:00:00", trial_ends_at: "2026-11-15 10:00:00", paid_until: null };
    expect(planStatus(b, now).state).toBe("expired");
    expect(canUseFeatures(b, now)).toBe(false);
  });
  it("is active while paid_until is in the future, expired once it passes", () => {
    const base = { created_at: "2026-01-01 00:00:00", trial_ends_at: "2026-01-15 00:00:00" };
    expect(planStatus({ ...base, paid_until: "2027-01-10 00:00:00" }, now).state).toBe("active");
    expect(planStatus({ ...base, paid_until: "2026-12-01 00:00:00" }, now).state).toBe("expired");
  });
  it("extends from the current end date, or from today when lapsed", () => {
    expect(toSqlDate(extendPaidUntil("2027-01-10 00:00:00", 1, now))).toBe("2027-02-10 00:00:00");
    expect(toSqlDate(extendPaidUntil("2026-01-01 00:00:00", 12, now))).toBe("2027-12-28 10:00:00");
  });
});

describe("draftReplies", () => {
  it("detects complaint topics in Turkish", () => {
    expect(detectTopics("Garson çok kaba, 40 dakika BEKLEDİK")).toEqual(["bekleme", "personel"]);
  });
  it("gives three drafts that greet by first name and sign with the business", () => {
    const d = draftReplies({ stars: 5, text: "Kahveler harika", name: "Ayşe Y.", business: "Liman Kafe" });
    expect(d).toHaveLength(3);
    for (const x of d) {
      expect(x.text.startsWith("Merhaba Ayşe,")).toBe(true);
      expect(x.text).toContain("Liman Kafe ekibi");
    }
  });
  it("addresses the complaint and never asks to change the review or offers a perk", () => {
    const d = draftReplies({ stars: 1, text: "Yemek soğuktu, çok bekledik", business: "Liman Kafe", contact: "0262 000 00 00" });
    const all = d.map((x) => x.text).join("\n");
    expect(all).toContain("Beklettiğimiz için özür dileriz");
    expect(all).toContain("0262 000 00 00");
    expect(all).not.toMatch(/yorumunuzu (değiştir|güncelle|sil|kaldır)|indirim|hediye|ücretsiz/i);
    expect(all).not.toMatch(/Bey|Hanım/);
  });
  it("skips masked or one-letter reviewer names", () => {
    expect(draftReplies({ stars: 4, name: "A", business: "X" })[0].text.startsWith("Merhaba,")).toBe(true);
  });
});
