import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import QuoteForm from "@/components/QuoteForm";
import ProductCard from "@/components/ProductCard";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { products } from "@/data/products";

export async function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return { title: product?.name || "Chi tiết sản phẩm", description: product?.short };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug) || products[0];
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const specs = Object.entries(product.specs);

  return (
    <main>
      <Breadcrumb items={[{label:"Trang chủ",href:"/"},{label:"Sản phẩm",href:"/san-pham"},{label:product.category,href:"/san-pham"},{label:product.name}]} />
      <section className="section cream" style={{ paddingTop: 24 }}><div className="container grid two" style={{ alignItems: "start" }}><div><div className="product-visual" style={{ height: 520, borderRadius: 32, background: `repeating-linear-gradient(108deg, ${product.colors.a} 0 32px, ${product.colors.b} 32px 64px, #D8AE59 64px 96px)` }} /><div className="grid four" style={{ marginTop: 12 }}>{["Ảnh chính", "Cận vân gỗ", "Bề mặt", "Phối cảnh"].map((x)=><div className="card" key={x} style={{ padding: 14 }}>{x}</div>)}</div></div><div className="form-card"><div className="tag">{product.category}</div><h1 style={{ color: "#111", fontSize: "clamp(34px,4vw,56px)", marginTop: 14 }}>{product.name}</h1><p className="text-muted" style={{ marginTop: 12 }}>{product.short}</p><div className="price" style={{ marginTop: 16 }}>Từ {product.price.toLocaleString("vi-VN")}đ/m²</div><div className="grid two" style={{ marginTop: 20 }}>{[["Mã", product.code],["Dòng", product.category],["Thương hiệu", product.brand],["Xuất xứ", product.origin],["Kích thước", product.size],["Độ dày", product.thickness],["Bề mặt", product.surface],["Bảo hành", product.warranty]].map(([k,v])=><div className="card" key={k} style={{ padding: 14 }}><strong>{k}</strong><p>{v}</p></div>)}</div><div className="btn-row" style={{ marginTop: 18 }}><Link className="btn primary" href={`/bao-gia?san-pham=${product.slug}`}>Nhận báo giá mẫu này</Link><a className="btn dark" href="tel:0978191789">Gọi/Zalo tư vấn nhanh</a></div></div></div></section>
      <section className="section white"><div className="container grid two"><div><h2>Tổng quan về {product.name}</h2><p className="text-muted" style={{ marginTop: 16 }}>{product.description}</p><div className="grid two" style={{ marginTop: 22 }}>{product.applications.map((app)=><div className="card" key={app}><div className="card-icon">✓</div><h3>{app}</h3><p>Không gian phù hợp để tư vấn và báo giá theo m².</p></div>)}</div></div><QuoteForm title="Tư vấn nhanh sản phẩm này" /></div></section>
      <section className="section cream"><div className="container"><h2>Bảng thông số kỹ thuật</h2><div className="table-wrap" style={{ marginTop: 24 }}><table><tbody>{specs.map(([k,v])=><tr key={k}><td><strong>{k}</strong></td><td>{v}</td></tr>)}</tbody></table></div></div></section>
      <section className="section dark"><div className="container"><h2>Ưu điểm nổi bật</h2><div className="grid three" style={{ marginTop: 28 }}>{["Vân gỗ đẹp", "Dễ vệ sinh", "Cảm giác sử dụng ổn định", "Hèm khóa hỗ trợ lắp đặt", "Phù hợp nhiều không gian", "Bảo hành rõ ràng"].map((item)=><div className="card" key={item}><div className="card-icon">★</div><h3>{item}</h3><p>Thông tin cần kiểm chứng theo từng mã sản phẩm thật khi nhập dữ liệu Backend.</p></div>)}</div></div></section>
      <section className="section white"><div className="container"><h2>Giá {product.name} được tính như thế nào?</h2><p className="text-muted" style={{ marginTop: 14 }}>Giá phụ thuộc loại sản phẩm, diện tích, phụ kiện, mặt bằng, khu vực thi công và dòng sản phẩm thực tế.</p><div className="btn-row" style={{ marginTop: 20 }}><Link className="btn primary" href="/bao-gia">Nhận báo giá sản phẩm này</Link></div></div></section>
      <section className="section cream"><div className="container"><h2>FAQ sản phẩm</h2><FAQ items={[{q:"Sản phẩm này phù hợp chung cư không?",a:"Có thể phù hợp tùy nhu cầu sử dụng, mặt bằng và ngân sách. Nên gửi diện tích để được tư vấn."},{q:"Giá đã gồm thi công chưa?",a:"Bản demo đang hiển thị giá vật tư tham khảo. Báo giá thật cần tách vật tư, phụ kiện và nhân công."},{q:"Có bảo hành không?",a:"Có, theo từng dòng sản phẩm và điều kiện sử dụng thực tế."}]} /></div></section>
      <section className="section white"><div className="container"><h2>Sản phẩm liên quan</h2><div className="grid three" style={{ marginTop: 24 }}>{related.map((item)=><ProductCard key={item.slug} product={item} />)}</div></div></section>
      <CTASection title="Bạn muốn xem mẫu thực tế hoặc nhận báo giá sản phẩm này?" />
    </main>
  );
}
