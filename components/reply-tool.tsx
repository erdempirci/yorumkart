"use client";

import { useMemo, useState } from "react";
import { draftReplies } from "@/lib/reply";

export function ReplyTool({ business }: { business: string }) {
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [copied, setCopied] = useState<number | null>(null);
  const drafts = useMemo(() => draftReplies({ stars, text, name, business, contact }), [stars, text, name, business, contact]);

  async function copy(i: number, v: string) {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(i);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="two">
      <div className="card stack">
        <h2>Yorumu yapıştırın</h2>
        <p className="muted small">Google Haritalar&apos;da veya İşletme Profili&apos;nde cevapsız bir yorumu kopyalayın; üç cevap taslağı anında hazırlanır.</p>
        <div><label htmlFor="rv-text">Yorum metni</label><textarea id="rv-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ör. Kahveler çok güzeldi ama 20 dakika bekledik." /></div>
        <div className="row">
          <div>
            <label htmlFor="rv-stars">Yıldız</label>
            <select id="rv-stars" value={stars} onChange={(e) => setStars(Number(e.target.value))}>
              {[5, 4, 3, 2, 1].map((s) => <option key={s} value={s}>{"★".repeat(s)} ({s})</option>)}
            </select>
          </div>
          <div><label htmlFor="rv-name">Yorumcunun adı (isteğe bağlı)</label><input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ayşe" /></div>
        </div>
        {stars <= 3 && (
          <div><label htmlFor="rv-contact">Size ulaşma yolu (isteğe bağlı)</label><input id="rv-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="0262 xxx xx xx veya e-posta" /></div>
        )}
        <p className="hint">Cevaplarda müşteriden yorumu değiştirmesini istemeyin, karşılığında indirim veya hediye vaat etmeyin; Google bunu yasaklıyor.</p>
      </div>
      <div className="stack">
        {drafts.map((d, i) => (
          <div key={d.label} className="card">
            <div className="banner"><h3 style={{ margin: 0 }}>{d.label}</h3><button type="button" className="btn ghost" onClick={() => copy(i, d.text)}>{copied === i ? "Kopyalandı" : "Kopyala"}</button></div>
            <p style={{ whiteSpace: "pre-line", marginTop: 10 }}>{d.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
