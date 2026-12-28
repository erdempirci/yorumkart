import Link from "next/link";

export function LegalLinks({ style }: { style?: React.CSSProperties }) {
  return (
    <p className="small muted" style={{ textAlign: "center", ...style }}>
      <Link href="/gizlilik">Gizlilik ve KVKK aydınlatma metni</Link> · <Link href="/sartlar">Kullanım şartları</Link>
    </p>
  );
}
