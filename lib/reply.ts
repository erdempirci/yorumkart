// Google yorumlarına Türkçe cevap taslakları. Yapay zekâ veya API gerektirmez; şablon + konu tespiti.
// Kurallar: müşteriden yorumu değiştirmesini/silmesini istemez, karşılığında indirim/hediye vaat etmez
// (Google politikası), kişinin cinsiyetini tahmin etmez ("Bey/Hanım" kullanmaz).

export type Topic = "bekleme" | "personel" | "fiyat" | "temizlik" | "lezzet";

const TOPIC_WORDS: Record<Topic, RegExp> = {
  bekleme: /bekle|geç gel|geç geldi|yavaş|uzun sür|sıra|saat sonra/,
  personel: /personel|garson|çalışan|kasiyer|kaba|ilgisiz|saygısız|güler ?yüz|samimi|ilgili|nazik/,
  fiyat: /pahalı|fiyat|ücret|hesap|uygun|ucuz|kazık/,
  temizlik: /kirli|temiz|hijyen|pis|koku/,
  lezzet: /lezzet|lezzetli|tat|soğuk|bayat|kalite|taze|yemek|kahve|ürün/,
};

const NEG_LINE: Record<Topic, string> = {
  bekleme: "Beklettiğimiz için özür dileriz; yoğun saatlerdeki düzenimizi gözden geçiriyoruz.",
  personel: "Ekibimizden beklediğiniz ilgiyi görmemeniz bizi üzdü; bunu ekibimizle birebir konuşacağız.",
  fiyat: "Fiyat konusundaki görüşünüzü not aldık; sunduğumuz değerin karşılığını hissettirmek bizim işimiz.",
  temizlik: "Temizlik bizim için olmazsa olmaz; bildirdiğiniz durumu hemen kontrol ediyoruz.",
  lezzet: "Ürünümüzün beklentinizi karşılamaması bizi üzdü; mutfak ekibimizle hemen ilgileniyoruz.",
};

const POS_PHRASE: Record<Topic, string> = {
  bekleme: "hızımız",
  personel: "ekibimiz",
  fiyat: "fiyatlarımız",
  temizlik: "temizliğimiz",
  lezzet: "ürünlerimiz",
};

export function detectTopics(text: string): Topic[] {
  const t = text.toLocaleLowerCase("tr-TR");
  return (Object.keys(TOPIC_WORDS) as Topic[]).filter((k) => TOPIC_WORDS[k].test(t));
}

export type ReplyInput = { stars: number; text?: string; name?: string; business: string; contact?: string };
export type Draft = { label: string; text: string };

function firstName(n?: string) {
  const v = (n ?? "").trim().split(/\s+/)[0] ?? "";
  // Google'da görünen ad "A***" veya tek harf olabilir; anlamsızsa selamlamada kullanma.
  return /^[\p{L}][\p{L}'-]{1,}$/u.test(v) ? v : "";
}

export function draftReplies(input: ReplyInput): Draft[] {
  const stars = Math.min(5, Math.max(1, Math.round(input.stars || 5)));
  const name = firstName(input.name);
  const hi = name ? `Merhaba ${name},` : "Merhaba,";
  const sign = `${input.business.trim()} ekibi`;
  const topics = detectTopics(input.text ?? "");
  const reach = input.contact?.trim()
    ? `Bize ${input.contact.trim()} üzerinden ulaşırsanız konuyu birebir çözmek isteriz.`
    : "Bize doğrudan ulaşırsanız konuyu birebir çözmek isteriz.";

  if (stars >= 4) {
    const liked = topics.length ? topics.slice(0, 2).map((t) => POS_PHRASE[t]).join(" ve ") : "";
    return [
      { label: "Kısa", text: `${hi} güzel yorumunuz için çok teşekkür ederiz! Sizi yeniden aramızda görmek isteriz.\n${sign}` },
      {
        label: "Sıcak",
        text: `${hi} vakit ayırıp yazdığınız için içtenlikle teşekkür ederiz.${liked ? ` ${liked[0].toLocaleUpperCase("tr-TR") + liked.slice(1)} hakkındaki güzel sözleriniz ekibimizi çok mutlu etti.` : " Memnun kalmanız ekibimizi çok mutlu etti."} Bir sonraki ziyaretinizde görüşmek üzere!\n${sign}`,
      },
      { label: "Resmi", text: `${hi} değerli yorumunuz için teşekkür ederiz. Beklentinizi karşılayabildiğimiz için memnuniyet duyuyoruz. Sizi tekrar ağırlamaktan mutluluk duyarız.\nSaygılarımızla, ${sign}` },
    ];
  }

  const specific = topics.length ? topics.slice(0, 2).map((t) => NEG_LINE[t]).join(" ") : "";
  if (stars === 3) {
    return [
      { label: "Kısa", text: `${hi} yorumunuz için teşekkür ederiz. ${specific || "Eksik kaldığımız noktayı öğrenmek isteriz."} Bir sonraki ziyaretinizde daha iyisini sunmak için çalışıyoruz.\n${sign}` },
      { label: "Sıcak", text: `${hi} dürüst geri bildiriminiz için teşekkür ederiz. Deneyiminizin tam istediğimiz gibi olmadığını görüyoruz. ${specific} ${reach}\n${sign}`.replace(/ {2,}/g, " ") },
      { label: "Resmi", text: `${hi} değerlendirmeniz için teşekkür ederiz. Paylaştığınız noktaları ekibimizle değerlendirip gerekli iyileştirmeleri yapacağız. ${reach}\nSaygılarımızla, ${sign}` },
    ];
  }
  return [
    { label: "Kısa", text: `${hi} yaşadığınız olumsuz deneyim için özür dileriz. ${specific || "Bunu düzeltmek istiyoruz."} ${reach}\n${sign}`.replace(/ {2,}/g, " ") },
    {
      label: "Sıcak",
      text: `${hi} bunu bizimle paylaştığınız için teşekkür ederiz; beklediğiniz deneyimi yaşatamadığımız için gerçekten üzgünüz. ${specific} Her misafirimizin memnun ayrılmasını istiyoruz. ${reach}\n${sign}`.replace(/ {2,}/g, " "),
    },
    { label: "Resmi", text: `${hi} geri bildiriminiz için teşekkür eder, yaşadığınız durumdan dolayı özür dileriz. Konu ilgili ekibimizce inceleniyor. ${reach}\nSaygılarımızla, ${sign}` },
  ];
}
