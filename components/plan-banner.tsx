import Link from "next/link";
import { planStatus } from "@/lib/plan";
import type { Business } from "@/lib/db";

const fmt = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

export function PlanBanner({ b }: { b: Business }) {
  const p = planStatus(b);
  if (p.state === "active") return null;
  const expired = p.state === "expired";
  return (
    <div className={`msg ${expired ? "err" : "ok"} banner`} role="status" style={{ marginTop: 16 }}>
      <span>
        {expired
          ? `Deneme süreniz ${fmt(p.until)} tarihinde bitti. Müşteri sayfanız çalışıyor, ancak yorum isteme ve QR indirme kapalı.`
          : `Ücretsiz denemenizin bitmesine ${p.daysLeft} gün kaldı (${fmt(p.until)}).`}
      </span>
      <Link className="btn" href="/panel/abonelik">{expired ? "Aboneliği başlat" : "Abonelik"}</Link>
    </div>
  );
}
