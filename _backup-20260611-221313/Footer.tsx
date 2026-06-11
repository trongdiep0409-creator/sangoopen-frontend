import Link from "next/link";

const columns = [
  {
    title: "Sản phẩm",
    links: [
      ["Sàn gỗ công nghiệp", "/san-pham"],
      ["Sàn nhựa SPC", "/san-pham"],
      ["Sàn gỗ xương cá", "/san-pham"],
      ["Sàn nhập khẩu", "/san-pham"],
      ["Phụ kiện hoàn thiện", "/san-pham"],
    ],
  },
  {
    title: "Dịch vụ & cẩm nang",
    links: [
      ["Thi công sàn gỗ", "/thi-cong-san-go"],
      ["Báo giá theo m²", "/bao-gia"],
      ["Dự án đã thi công", "/du-an"],
      ["Cẩm nang chọn sàn", "/tin-tuc"],
      ["Hợp tác đại lý", "/hop-tac-dai-ly-nha-thau"],
    ],
  },
  {
    title: "Thương hiệu",
    links: [
      ["Về chúng tôi", "/gioi-thieu"],
      ["Cam kết chất lượng", "/gioi-thieu#cam-ket"],
      ["Quy trình tư vấn", "/gioi-thieu#quy-trinh"],
      ["Chính sách bảo hành", "/chinh-sach-bao-hanh"],
      ["Liên hệ", "/lien-he"],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo footer-logo" aria-label="Sàn Gỗ Open">
            <span className="logo-mark">O</span>
            <span className="logo-text">
              <strong>Sàn Gỗ <em>Open</em></strong>
              <small>Premium Flooring</small>
            </span>
          </Link>
          <p>
            Sàn Gỗ Open tư vấn, cung cấp và thi công sàn gỗ, sàn nhựa SPC,
            sàn xương cá và phụ kiện hoàn thiện cho nhà ở, showroom, văn phòng
            và công trình cao cấp.
          </p>
          <div className="footer-cta-row">
            <Link href="/bao-gia" className="btn primary">Gửi yêu cầu báo giá</Link>
            <Link href="/lien-he" className="btn ghost-dark">Nhận tư vấn chọn sàn</Link>
          </div>
        </div>

        {columns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h4>{column.title}</h4>
            {column.links.map(([label, href]) => (
              <Link key={label} href={href}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Sàn Gỗ Open. Thiết kế hệ thống nội dung và bán hàng dài hạn.</span>
        <span>Facebook · YouTube · TikTok</span>
      </div>
    </footer>
  );
}
