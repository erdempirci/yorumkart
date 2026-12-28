import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Gizlilik ve KVKK aydınlatma metni — YorumKart" };
export const dynamic = "force-dynamic";

export default function Gizlilik() {
  const s = site();
  return (
    <div className="narrow legal">
      <Link href="/" className="logo"><i>★</i>YorumKart</Link>
      <h1 style={{ marginTop: 24 }}>Gizlilik ve KVKK aydınlatma metni</h1>
      {!s.configured && <div className="msg err">Taslak: satıcı bilgileri henüz girilmedi. Canlıya çıkmadan önce bir hukukçuya kontrol ettirin.</div>}
      <p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) 10. maddesi uyarınca YorumKart hizmetini kullanan işletmeleri ve bu işletmelerin müşterilerini bilgilendirmek için hazırlanmıştır.</p>

      <h2>1. Veri sorumlusu</h2>
      <p>İşletme hesabı verileri için veri sorumlusu {s.operator} ({s.address}, {s.email}) olup bundan sonra &quot;YorumKart&quot; olarak anılır. İşletmelerin kendi müşterilerine ait veriler için veri sorumlusu ilgili işletmedir; YorumKart bu verileri işletme adına, onun talimatıyla işleyen <b>veri işleyendir</b>.</p>

      <h2>2. Hangi verileri işliyoruz?</h2>
      <ul>
        <li><b>İşletme hesabı:</b> işletme adı, e-posta adresi, şifrenin geri döndürülemez özeti, Google yorum bağlantısı, mesaj şablonu, kullanım kayıtları.</li>
        <li><b>İşletmenin müşterileri:</b> WhatsApp isteğinde yazılan ad (isteğe bağlı) ve telefon numarasının yalnızca son 4 hanesi. Tam numara sunucuda saklanmaz; mesaj işletmenin kendi WhatsApp uygulamasından gönderilir.</li>
        <li><b>Özel not bırakanlar:</b> not metni ve isteğe bağlı olarak yazılan telefon veya e-posta.</li>
        <li><b>Ziyaret istatistikleri:</b> sayfanın açıldığı zaman ve kaynağı (QR, NFC, WhatsApp, bağlantı). Ad, IP adresi veya cihaz kimliği saklanmaz.</li>
      </ul>

      <h2>3. Amaç ve hukuki sebep</h2>
      <p>Veriler; hizmetin sunulması ve sözleşmenin ifası (KVKK m.5/2-c), yasal yükümlülüklerin yerine getirilmesi (m.5/2-ç) ve hizmetin güvenliği ile geliştirilmesine yönelik meşru menfaat (m.5/2-f) sebeplerine dayanılarak işlenir. İşletmeler, müşterilerine WhatsApp mesajı göndermeden önce gerekli iletişim iznini almakla yükümlüdür.</p>

      <h2>4. Aktarım</h2>
      <p>Veriler, hizmetin barındırıldığı altyapı sağlayıcılarında (sunucu ve veritabanı hizmetleri; yurt dışında bulunabilir) saklanır. Yurt dışına aktarım KVKK m.9 kapsamındaki şartlara uygun yapılır. Veriler reklam amacıyla üçüncü kişilere satılmaz veya paylaşılmaz.</p>

      <h2>5. Saklama süresi</h2>
      <p>Hesap verileri hesap açık kaldığı sürece, hesap kapatıldıktan sonra ise yasal saklama süreleri boyunca tutulur ve süre sonunda silinir veya anonim hale getirilir.</p>

      <h2>6. Haklarınız</h2>
      <p>KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Taleplerinizi {s.email} adresine iletebilirsiniz. İşletmeye özel not bıraktıysanız talebinizi doğrudan ilgili işletmeye de iletebilirsiniz.</p>

      <p className="small muted" style={{ marginTop: 24 }}>Son güncelleme: Aralık 2026</p>
    </div>
  );
}
