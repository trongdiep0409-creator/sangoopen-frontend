"use client";

import Link from "next/link";
import { useState } from "react";

const menu = [
  ["Trang chủ", "/"],
  ["Về chúng tôi", "/gioi-thieu"],
  ["Sản phẩm", "/san-pham"],
  ["Thi công sàn gỗ", "/thi-cong-san-go"],
  ["Dự án", "/du-an"],
  ["Báo giá", "/bao-gia"],
  ["Cẩm nang", "/tin-tuc"],
  ["Liên hệ", "/lien-he"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Sàn Gỗ Open">
          <span className="logo-mark">O</span>
          <span>Sàn Gỗ Open</span>
        </Link>

        <nav className="main-nav" aria-label="Menu chính">
          {menu.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <div className="hotline">
            <strong>0978.191.789</strong><br />0975.408.565
          </div>
          <Link href="/bao-gia" className="btn primary">Nhận báo giá theo m²</Link>
        </div>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Mở menu">
          {open ? "×" : "☰"}
        </button>
      </div>

      <div className={`container mobile-menu ${open ? "open" : ""}`}>
        {menu.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <Link href="/bao-gia" className="btn primary full" onClick={() => setOpen(false)}>Nhận báo giá theo m²</Link>
      </div>
    </header>
  );
}
