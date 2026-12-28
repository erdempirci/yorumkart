// Satıcı (YorumKart'ı işleten kişi/şirket) bilgileri. Yasal metinlerde ve abonelik
// sayfasında gösterilir; canlıya çıkmadan önce ortam değişkenleriyle doldurulmalı.
export function site() {
  return {
    operator: process.env.OPERATOR_NAME || "[Şirket unvanı / ad soyad]",
    address: process.env.OPERATOR_ADDRESS || "[Açık adres]",
    email: process.env.CONTACT_EMAIL || "[iletisim@alanadiniz.com]",
    whatsapp: (process.env.SALES_WHATSAPP || "").replace(/\D/g, ""), // 905xxxxxxxxx
    priceMonthly: process.env.PRICE_MONTHLY || "", // ör. "499 TL + KDV"
    configured: Boolean(process.env.OPERATOR_NAME && process.env.OPERATOR_ADDRESS && process.env.CONTACT_EMAIL),
  };
}
