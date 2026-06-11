import Link from "next/link";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import { categories, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Sản phẩm sàn gỗ, sàn nhựa và phụ kiện",
  description: "Khám phá các dòng sàn gỗ công nghiệp, sàn nhựa SPC, sàn xương cá, sàn nhập khẩu và phụ kiện hoàn thiện tại Sàn Gỗ Open."
};

const filters = ["Loại sàn", "Dòng/thương hiệu", "Độ dày", "Màu sắc", "Nhu cầu sử dụng", "Tính năng", "Phân khúc"];

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Sản phẩm</div><h1>Sàn gỗ, sàn nhựa và phụ kiện hoàn thiện cho mọi không gian</h1><p className="lead" style={{ marginTop: 18 }}>Khám phá các dòng sàn gỗ công nghiệp, sàn nhựa SPC, sàn xương cá, sàn nhập khẩu và phụ kiện hoàn thiện. Sàn Gỗ Open hỗ trợ tư vấn mẫu theo diện tích, phong cách nội thất, ngân sách và nhu cầu sử dụng thực tế.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="/bao-gia">Nhận báo giá theo m²</Link><Link className="btn ghost" href="/lien-he">Tư vấn chọn mẫu phù hợp</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Tìm kiếm và lọc sản phẩm" desc="Giao diện bộ lọc demo. Khi nối WordPress/WooCommerce, bộ lọc sẽ dùng taxonomy, attribute và giá trị sản phẩm thật." /><div className="form-card" style={{ marginBottom: 24 }}><input className="input" placeholder="Tìm sản phẩm theo tên, mã, dòng sàn..." /><div className="filter-row" style={{ marginTop: 14, marginBottom: 0 }}>{filters.map((item, i)=><button className={`filter-chip ${i===0 ? "active" : ""}`} key={item}>{item}</button>)}</div></div><div className="grid three">{categories.map((cat)=><Link href="#danh-sach" className="card category-card" key={cat.title}><div><div className="mock-floor" /><h3>{cat.title}</h3><p>{cat.desc}</p></div><span className="text-gold">Xem danh mục →</span></Link>)}</div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="Gợi ý chọn sàn theo nhu cầu" /><div className="table-wrap"><table><thead><tr><th>Nhu cầu</th><th>Dòng sàn gợi ý</th><th>Lý do</th></tr></thead><tbody><tr><td>Chung cư/nhà ở</td><td>Sàn gỗ 8mm/12mm</td><td>Ấm chân, dễ phối nội thất</td></tr><tr><td>Không gian cao cấp</td><td>Sàn xương cá</td><td>Tăng cảm giác sang trọng</td></tr><tr><td>Khu vực dễ ẩm</td><td>Sàn nhựa SPC</td><td>Ổn định hơn trong môi trường ẩm</td></tr><tr><td>Văn phòng/showroom</td><td>SPC hoặc dòng chịu mài mòn</td><td>Thi công nhanh, dễ vệ sinh</td></tr><tr><td>Đại lý/nhà thầu</td><td>Dòng sản phẩm chủ lực</td><td>Dễ tư vấn và triển khai theo số lượng</td></tr></tbody></table></div></div></section>
      <section id="danh-sach" className="section cream"><div className="container"><SectionHeading title="Danh sách sản phẩm" desc="Card sản phẩm có ảnh, tên, mã, dòng, độ dày, xuất xứ, bảo hành, ứng dụng và CTA báo giá." /><div className="grid four">{products.map((product)=><ProductCard key={product.slug} product={product} />)}</div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="So sánh nhanh các dòng sàn" /><div className="table-wrap"><table><thead><tr><th>Tiêu chí</th><th>Sàn gỗ công nghiệp</th><th>Sàn nhựa SPC</th><th>Sàn xương cá</th></tr></thead><tbody><tr><td>Thẩm mỹ</td><td>Ấm, tự nhiên</td><td>Hiện đại, đa dạng</td><td>Cao cấp, nổi bật</td></tr><tr><td>Chịu ẩm</td><td>Theo dòng sản phẩm</td><td>Tốt hơn</td><td>Theo dòng sản phẩm</td></tr><tr><td>Chi phí</td><td>Trung bình đến cao</td><td>Tối ưu</td><td>Cao hơn</td></tr><tr><td>Không gian</td><td>Nhà ở, căn hộ</td><td>Khu dễ ẩm, văn phòng</td><td>Phòng khách, showroom</td></tr></tbody></table></div></div></section>
      <section className="section dark"><div className="container grid two"><div><SectionHeading title="Quy trình mua hàng và thi công" /><div className="timeline">{["Chọn dòng sản phẩm", "Tư vấn", "Khảo sát", "Báo giá", "Thi công/nghiệm thu/bảo hành"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><SectionHeading title="Chính sách sản phẩm" /><div className="grid two">{["Tư vấn đúng nhu cầu", "Báo giá rõ", "Hỗ trợ xem mẫu", "Hỗ trợ khảo sát", "Bảo hành theo từng dòng", "Hỗ trợ đại lý/nhà thầu"].map((item)=><div className="card" key={item}>✓ {item}</div>)}</div></div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="FAQ sản phẩm" /><FAQ items={[{q:"Nên chọn sàn 8mm hay 12mm?",a:"Sàn 8mm tối ưu chi phí, phù hợp phòng ngủ/căn hộ. Sàn 12mm chắc chân hơn, phù hợp khu vực sử dụng nhiều."},{q:"Giá sản phẩm đã gồm thi công chưa?",a:"Tùy báo giá. Nên tách rõ vật tư, phụ kiện, lớp lót và nhân công."},{q:"Có thể xem mẫu thực tế không?",a:"Có, hãy gửi nhu cầu để được tư vấn mẫu phù hợp."}]} /></div></section>
      <CTASection title="Bạn cần báo giá sàn gỗ hoặc sàn nhựa cho công trình của mình?" />
    </main>
  );
}
