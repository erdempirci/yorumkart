// Ödeme alındıktan sonra işletmenin aboneliğini elle uzatır.
// Kullanım: npm run aktif-et -- isletme@eposta.com 1   (1 ay; 12 = 1 yıl)
// DATABASE_URL / DATABASE_AUTH_TOKEN ortam değişkenleri canlı veritabanını gösterir.
import { createClient } from "@libsql/client";

const [email, monthsArg = "1"] = process.argv.slice(2);
const months = Number(monthsArg);
if (!email || !Number.isInteger(months) || months < 1 || months > 36) {
  console.error("Kullanım: npm run aktif-et -- <e-posta> <ay sayısı (1-36)>");
  process.exit(1);
}
const db = createClient({ url: process.env.DATABASE_URL || "file:./data/local.db", authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
const { rows } = await db.execute({ sql: "SELECT id, name, paid_until FROM businesses WHERE email = ?", args: [email.toLowerCase()] });
if (!rows.length) {
  console.error(`Bulunamadı: ${email}`);
  process.exit(1);
}
const now = new Date();
const cur = rows[0].paid_until ? new Date(String(rows[0].paid_until).replace(" ", "T") + "Z") : null;
const start = cur && cur > now ? cur : now;
start.setUTCMonth(start.getUTCMonth() + months);
const until = start.toISOString().slice(0, 19).replace("T", " ");
await db.execute({ sql: "UPDATE businesses SET paid_until = ? WHERE id = ?", args: [until, rows[0].id] });
console.log(`${rows[0].name}: abonelik ${until} (UTC) tarihine kadar aktif.`);
