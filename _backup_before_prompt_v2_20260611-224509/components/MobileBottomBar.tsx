import Link from "next/link";

export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar" aria-label="Thanh thao tác nhanh trên di động">
      <Link href="/san-pham">Mẫu sàn</Link>
      <Link href="/lien-he">Tư vấn</Link>
      <Link href="/bao-gia">Báo giá</Link>
    </div>
  );
}
