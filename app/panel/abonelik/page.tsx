import { requireBusiness } from "@/lib/auth";
import { planStatus } from "@/lib/plan";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const fmt = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

export default async function Abonelik() {
  const b = await requireBusiness();
  const p = planStatus(b);
  const s = site();
  const text = `Merhaba, YorumKart aboneliğimi başlatmak istiyorum. İşletme: ${b.name} (${b.email})`;
  const wa = s.whatsapp ? `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(text)}` : null;
  const mail = `mailto:${s.email}?subject=${encodeURIComponent("YorumKart abonelik")}&body=${encodeURIComponent(text)}`;
  const label = { trial: "Ücretsiz deneme", active: "Abonelik aktif", expired: "Deneme bitti" }[p.state];
  return (
    <div className="two">
      <div className="card">
        <h2>Hesap durumu</h2>
        <p><span className={`tag ${p.state === "active" ? "g" : p.state === "trial" ? "y" : ""}`}>{label}</span></p>
        <p className="muted">
          {p.state === "expired" ? `Bitiş: ${fmt(p.until)}` : `${fmt(p.until)} tarihine kadar (${p.daysLeft} gün)`}
        </p>
      </div>
      <div className="card">
        <h2>Aboneliği başlat</h2>
        {s.priceMonthly && <p style={{ fontSize: "1.4rem", fontWeight: 700 }}>{s.priceMonthly} <span className="small muted">/ ay</span></p>}
        <p className="muted">Ödeme bağlantısını ve faturanızı size iletelim. Ödeme alındığında hesabınız aynı gün açılır.</p>
        <div className="row">
          {wa && <a className="btn" href={wa} target="_blank" rel="noreferrer">WhatsApp ile yaz</a>}
          <a className={`btn ${wa ? "ghost" : ""}`} href={mail}>E-posta gönder</a>
        </div>
      </div>
    </div>
  );
}
