import Link from "next/link";

const cols = [
  {
    title: "Danh mục sản phẩm",
    links: ["Sàn gỗ công nghiệp", "Sàn nhựa SPC", "Sàn gỗ xương cá", "Sàn gỗ nhập khẩu", "Phụ kiện thi công"]
  },
  {
    title: "Dịch vụ",
    links: ["Thi công sàn gỗ", "Báo giá sàn gỗ", "Báo giá sàn nhựa", "Tư vấn chọn sàn", "Hợp tác đại lý / nhà thầu"]
  },
  {
    title: "Về Sàn Gỗ Open",
    links: ["Về chúng tôi", "Dự án đã thi công", "Cẩm nang", "Liên hệ", "Catalogue / hồ sơ năng lực"]
  },
  {
    title: "Chính sách",
    links: ["Chính sách bảo hành", "Chính sách đổi trả", "Chính sách bảo mật", "Điều khoản dịch vụ"]
  }
];

const linkMap: Record<string, string> = {
  "Thi công sàn gỗ": "/thi-cong-san-go",
  "Báo giá sàn gỗ": "/bao-gia",
  "Báo giá sàn nhựa": "/bao-gia",
  "Tư vấn chọn sàn": "/lien-he",
  "Hợp tác đại lý / nhà thầu": "/hop-tac-dai-ly-nha-thau",
  "Về chúng tôi": "/gioi-thieu",
  "Dự án đã thi công": "/du-an",
  "Cẩm nang": "/tin-tuc",
  "Liên hệ": "/lien-he",
  "Chính sách bảo hành": "/chinh-sach-bao-hanh",
  "Chính sách bảo mật": "/chinh-sach-bao-mat-dieu-khoan",
  "Điều khoản dịch vụ": "/chinh-sach-bao-mat-dieu-khoan"
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="logo">
              <span className="logo-mark">O</span>
              <span>Sàn Gỗ Open</span>
            </Link>
            <p style={{ marginTop: 18 }}>
              Sàn Gỗ Open cung cấp và thi công sàn gỗ công nghiệp, sàn nhựa SPC,
              sàn xương cá, sàn nhập khẩu và phụ kiện hoàn thiện cho nhà ở,
              showroom, văn phòng, đại lý, nhà thầu và công trình.
            </p>
            <div className="footer-contact" style={{ marginTop: 18 }}>
              <p><strong>Hotline/Zalo:</strong> 0978.191.789 · 0975.408.565</p>
              <p><strong>Email:</strong> lienhe@sangoopen.vn</p>
              <p><strong>Khu vực:</strong> Hà Nội · Bắc Giang · Quảng Ninh · Hải Dương</p>
            </div>
          </div>

          {cols.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((item) => (
                <Link key={item} href={linkMap[item] || "/san-pham"}>{item}</Link>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sàn Gỗ Open. Frontend demo sẵn sàng kết nối WordPress API.</span>
          <span>Facebook · YouTube · TikTok</span>
        </div>
      </div>
    </footer>
  );
}
