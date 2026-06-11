import Link from "next/link";

export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar">
      <a href="tel:0978191789">Gọi</a>
      <a href="https://zalo.me/0978191789">Zalo</a>
      <Link href="/bao-gia">Báo giá</Link>
    </div>
  );
}
