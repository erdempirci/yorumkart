import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { TRIAL_DAYS } from "@/lib/plan";

export const metadata: Metadata = { title: "Kullanım şartları — YorumKart" };
export const dynamic = "force-dynamic";

export default function Sartlar() {
  const s = site();
  return (
    <div className="narrow legal">
      <Link href="/" className="logo"><i>★</i>YorumKart</Link>
      <h1 style={{ marginTop: 24 }}>Kullanım şartları</h1>
      {!s.configured && <div className="msg err">Taslak: satıcı bilgileri henüz girilmedi. Canlıya çıkmadan önce bir hukukçuya kontrol ettirin.</div>}

      <h2>1. Taraflar ve hizmet</h2>
      <p>Bu şartlar, {s.operator} ({s.address}) ile YorumKart&apos;a kayıt olan işletme arasındadır. YorumKart; QR/NFC kart ve WhatsApp mesajıyla müşterilerden Google yorumu istemeye, işletmeye özel geri bildirim toplamaya ve yorumlara cevap taslağı hazırlamaya yarayan bir yazılım hizmetidir. Hizmet yalnızca işletmelere (tacir veya esnaf) yöneliktir.</p>

      <h2>2. Deneme ve abonelik</h2>
      <p>Yeni hesaplar {TRIAL_DAYS} gün ücretsiz deneme ile başlar; deneme için ödeme bilgisi istenmez. Deneme bitince abonelik başlatılmazsa panel özellikleri (WhatsApp ile yorum isteme, QR indirme) kilitlenir; müşterilerin yorum sayfası çalışmaya devam eder.{s.priceMonthly ? ` Aylık ücret ${s.priceMonthly}'dir.` : ""} Abonelik her dönem sonunda iptal edilebilir; başlamış dönemin ücreti iade edilmez.</p>

      <h2>3. İşletmenin yükümlülükleri</h2>
      <ul>
        <li>Google İşletme Profili politikalarına uymak: yorum karşılığında indirim, hediye veya başka bir menfaat sunmamak; yalnızca memnun müşterileri seçerek yorum istememek; sahte yorum yazmamak veya yazdırmamak.</li>
        <li>Müşterilerine WhatsApp mesajı göndermeden önce iletişim iznini almak ve KVKK kapsamındaki aydınlatma yükümlülüğünü yerine getirmek.</li>
        <li>Hesap şifresini korumak ve hesabı başkasına kullandırmamak.</li>
      </ul>

      <h2>4. Sorumluluk</h2>
      <p>YorumKart, Google&apos;ın yorumları yayımlayıp yayımlamayacağına, sıralamaya veya puana dair bir garanti vermez. Hizmet &quot;olduğu gibi&quot; sunulur; YorumKart&apos;ın toplam sorumluluğu son 12 ayda ödenen abonelik bedeliyle sınırlıdır.</p>

      <h2>5. Fesih</h2>
      <p>İşletme hesabını dilediği zaman kapatabilir. Bu şartların veya Google politikalarının ihlali halinde YorumKart hesabı askıya alabilir.</p>

      <h2>6. Uyuşmazlık</h2>
      <p>Bu şartlar Türk hukukuna tabidir. Uyuşmazlıklarda {s.operator}&apos;ın yerleşim yerindeki mahkemeler ve icra daireleri yetkilidir.</p>

      <p>İletişim: {s.email}</p>
      <p className="small muted" style={{ marginTop: 24 }}>Son güncelleme: Aralık 2026</p>
    </div>
  );
}
