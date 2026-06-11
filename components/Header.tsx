"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  ["Trang chủ", "/"],
  ["Về chúng tôi", "/gioi-thieu"],
  ["Sản phẩm", "/san-pham"],
  ["Thi công sàn gỗ", "/thi-cong-san-go"],
  ["Dự án", "/du-an"],
  ["Báo giá", "/bao-gia"],
  ["Cẩm nang", "/tin-tuc"],
  ["Liên hệ", "/lien-he"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-shell container">
        <Link href="/" className="logo" aria-label="Sàn Gỗ Open">
          <span className="logo-mark">O</span>
          <span className="logo-text">
            <strong>Sàn Gỗ <em>Open</em></strong>
            <small>Premium Flooring</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Menu chính">
          {menu.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href || (href !== "/" && pathname.startsWith(href)) ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/bao-gia" className="btn primary header-cta">
            Nhận báo giá theo m²
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setOpen((current) => !current)}
            aria-label="Mở menu"
            aria-expanded={open}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <div className="container mobile-menu-inner">
          {menu.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/bao-gia" className="btn primary full" onClick={() => setOpen(false)}>
            Nhận báo giá theo m²
          </Link>
        </div>
      </div>
    </header>
  );
}
