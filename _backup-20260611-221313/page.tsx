import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import QuoteForm from "@/components/QuoteForm";
import { categories, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Sàn gỗ & sàn nhựa chính hãng cho nhà ở, showroom và công trình",
  description:
    "Sàn Gỗ Open tư vấn chọn mẫu, cung cấp sàn gỗ, sàn nhựa SPC, phụ kiện và thi công trọn gói theo diện tích, ngân sách và nhu cầu sử dụng.",
};

const painPoints = [
  "Chọn sai vật liệu khiến sàn phồng rộp, hở mép hoặc nhanh xuống cấp.",
  "Báo giá không bóc tách rõ phụ kiện, lớp lót và nhân công.",
  "Màu sàn đẹp trên ảnh nhưng không hợp ánh sáng, nội thất và diện tích thật.",
  "Thi công không kiểm tra nền, độ ẩm và khe giãn nở trước khi lắp đặt.",
];

const spaces = [
  ["Nhà ở & căn hộ", "Ưu tiên màu ấm, êm chân, dễ vệ sinh và an toàn cho sinh hoạt gia đình."],
  ["Showroom & văn phòng", "Ưu tiên chống mài mòn, thi công nhanh, dễ bảo trì và giữ hình ảnh thương hiệu."],
  ["Biệt thự & duplex", "Ưu tiên sàn xương cá, vân gỗ sâu, bề mặt sang trọng và độ hoàn thiện cao."],
  ["Khu vực dễ ẩm", "Ưu tiên sàn nhựa SPC hoặc dòng sàn chịu ẩm phù hợp điều kiện sử dụng."],
];

const process = ["Tiếp nhận nhu cầu", "Tư vấn mẫu theo không gian", "Bóc tách dự toán", "Khảo sát mặt bằng", "Thi công", "Nghiệm thu & bàn giao"];

export default function HomePage() {
  return (
    <main>
      <section className="hero dark-hero">
        <div className="container hero-grid">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">Sàn gỗ · Sàn nhựa · Thi công trọn gói</p>
            <h1>Sàn gỗ & sàn nhựa chính hãng cho nhà ở, showroom và công trình cao cấp</h1>
            <p className="lead">
              Sàn Gỗ Open giúp bạn chọn đúng mẫu sàn theo không gian, ngân sách và nhu cầu sử dụng thực tế: từ vật tư, phụ kiện, lớp lót đến thi công hoàn thiện.
            </p>
            <div className="btn-row">
              <Link className="btn primary" href="/bao-gia">Nhận báo giá theo m²</Link>
              <Link className="btn ghost-dark" href="/san-pham">Xem mẫu sàn thực tế</Link>
            </div>
            <div className="hero-checks">
              <span>✓ Tư vấn theo mặt bằng</span>
              <span>✓ Thi công trọn gói</span>
              <span>✓ Bóc tách rõ phụ kiện</span>
              <span>✓ Bảo hành theo dòng sản phẩm</span>
            </div>
          </div>
          <div className="premium-visual reveal-up delay-1" aria-label="Phối cảnh sàn gỗ phòng khách cao cấp">
            <div className="visual-window">
              <span className="floor-line" />
              <span className="floor-line two" />
              <span className="floor-line three" />
            </div>
            <div className="visual-badge">Mẫu phối cảnh thực tế</div>
          </div>
        </div>
      </section>

      <section className="proof-strip">
        <div className="container proof-grid">
          <div><strong>Đa dạng</strong><span>Mẫu sàn</span></div>
          <div><strong>Trọn gói</strong><span>Vật tư & thi công</span></div>
          <div><strong>Rõ ràng</strong><span>Dự toán theo m²</span></div>
          <div><strong>Bền vững</strong><span>Tư vấn theo công trình</span></div>
        </div>
      </section>

      <section className="section dark">
        <div className="container section-center">
          <p className="eyebrow danger">Cảnh báo chọn sai sàn</p>
          <h2>Chọn sai sàn có thể khiến công trình xuống cấp chỉ sau vài mùa thời tiết</h2>
          <p className="section-desc">Đừng chỉ nhìn vào mẫu màu và giá/m². Độ ẩm nền, loại lớp lót, phụ kiện và tay nghề thi công quyết định trải nghiệm sử dụng lâu dài.</p>
          <div className="grid four mt-40">
            {painPoints.map((item, index) => (
              <article className="dark-card reveal-card" key={item}>
                <span className="num">0{index + 1}</span>
                <h3>{item}</h3>
                <p>Đây là điểm cần kiểm tra trước khi quyết định mua vật tư và thi công.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container section-center">
          <p className="eyebrow">Tư vấn theo nhu cầu</p>
          <h2>Tư vấn đúng loại sàn cho từng không gian, ngân sách và thói quen sử dụng</h2>
          <div className="grid two mt-40">
            {spaces.map(([title, desc]) => (
              <article className="soft-card reveal-card" key={title}>
                <p className="pill">{title}</p>
                <h3>{desc}</h3>
                <Link href="/lien-he">Liên hệ chọn mẫu →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream compact-top">
        <div className="container section-center">
          <p className="eyebrow">Danh mục sản phẩm</p>
          <h2>Chọn dòng sàn phù hợp với công trình của bạn</h2>
          <div className="grid three mt-40">
            {categories.map((cat) => (
              <Link className="category-card reveal-card" href="/san-pham" key={cat.title}>
                <span>{cat.title}</span>
                <p>{cat.desc}</p>
                <strong>Xem danh mục ↗</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container section-center">
          <p className="eyebrow">Sản phẩm đề xuất</p>
          <h2>Mẫu sàn được khách hàng quan tâm nhiều</h2>
          <p className="section-desc">Các dòng sàn phổ biến cho nhà ở, showroom, văn phòng và công trình cần hoàn thiện nhanh.</p>
          <div className="grid three mt-40">
            {products.slice(0, 6).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container split-feature">
          <div>
            <p className="eyebrow">Tính năng giữ chân khách hàng</p>
            <h2>Nhấp chọn mẫu sàn và xem phối cảnh trước khi quyết định</h2>
            <p>
              Website nên giữ khối mô phỏng phối cảnh, bảng tính dự toán và CTA gửi mặt bằng. Đây là các điểm giúp khách ở lại lâu hơn và chuyển đổi tốt hơn.
            </p>
            <div className="btn-row">
              <Link className="btn primary" href="/san-pham">Xem mẫu sàn</Link>
              <Link className="btn light-ghost" href="/bao-gia">Tính dự toán</Link>
            </div>
          </div>
          <div className="simulator-card">
            {products.slice(0, 4).map((product) => (
              <div className="simulator-row" key={product.slug}>
                <span style={{ background: `linear-gradient(135deg, ${product.colors.a}, ${product.colors.b})` }} />
                <strong>{product.name}</strong>
                <em>{product.price.toLocaleString("vi-VN")}đ/m²</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container section-center">
          <p className="eyebrow">Quy trình chuẩn</p>
          <h2>Quy trình tư vấn – thi công – bàn giao chuyên nghiệp</h2>
          <div className="process-grid mt-40">
            {process.map((step, index) => (
              <article className="process-card" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
                <p>Mỗi bước được kiểm soát để giảm sai lệch vật tư, chi phí và tiến độ.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container grid two align-start">
          <div>
            <p className="eyebrow">Dự toán trực tuyến</p>
            <h2>Bảng tính dự toán động chi phí m² sàn</h2>
            <p className="lead smaller">Nhập diện tích, chọn dòng sàn và lớp lót để ước tính chi phí vật tư, phụ kiện và nhân công.</p>
            <Link className="btn primary" href="/bao-gia">Mở bảng tính dự toán</Link>
          </div>
          <QuoteForm title="Gửi yêu cầu báo giá nhanh" />
        </div>
      </section>
    </main>
  );
}
