import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import { categories } from "@/data/products";

export const metadata: Metadata = { title: "Hợp tác đại lý, nhà thầu", description: "Đăng ký hợp tác đại lý, nhà thầu, kiến trúc sư và đơn vị công trình cùng Sàn Gỗ Open." };

export default function PartnerPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Hợp tác B2B</div><h1>Hợp tác đại lý, nhà thầu và công trình cùng Sàn Gỗ Open</h1><p className="lead" style={{ marginTop: 18 }}>Sàn Gỗ Open tìm kiếm đối tác đại lý, nhà thầu, kiến trúc sư và đơn vị thi công có nhu cầu phân phối, tư vấn hoặc triển khai các dòng sàn gỗ, sàn nhựa và phụ kiện hoàn thiện.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="#form">Đăng ký hợp tác</Link><Link className="btn ghost" href="/san-pham">Nhận catalogue sản phẩm</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Ai phù hợp hợp tác?" /><div className="grid three">{["Đại lý vật liệu nội thất", "Nhà thầu xây dựng", "Kiến trúc sư/nội thất", "Đội thi công sàn", "Chủ showroom", "Đơn vị công trình"].map((item)=><div className="card" key={item}><div className="card-icon">B2B</div><h3>{item}</h3><p>Nhóm đối tác có thể cùng phân phối, tư vấn hoặc triển khai công trình.</p></div>)}</div></div></section>
      <section className="section white"><div className="container grid two"><div><SectionHeading title="Lợi ích khi hợp tác" /><div className="grid two">{["Danh mục sản phẩm đa dạng", "Hỗ trợ catalogue/mẫu", "Chính sách giá theo đối tác nếu có", "Hỗ trợ kỹ thuật sản phẩm", "Hỗ trợ tư vấn công trình", "Hỗ trợ truyền thông nếu có"].map((item)=><div className="card" key={item}>✓ {item}</div>)}</div></div><div><SectionHeading title="Danh mục sản phẩm cho đối tác" /><div className="grid two">{categories.slice(0,5).map((cat)=><div className="card" key={cat.title}><h3>{cat.title}</h3><p>{cat.desc}</p></div>)}</div></div></div></section>
      <section className="section dark"><div className="container grid two"><div><SectionHeading title="Quy trình đăng ký hợp tác" /><div className="timeline">{["Gửi thông tin", "Tư vấn chính sách", "Nhận catalogue/mẫu", "Bắt đầu hợp tác"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><SectionHeading title="FAQ hợp tác" /><FAQ items={[{q:"Ai có thể đăng ký hợp tác?",a:"Đại lý, nhà thầu, kiến trúc sư, đội thi công, showroom hoặc đơn vị công trình."},{q:"Có hỗ trợ mẫu không?",a:"Có thể hỗ trợ catalogue/mẫu theo chính sách thực tế."},{q:"Chính sách giá thế nào?",a:"Cần trao đổi theo khu vực, sản lượng và hình thức hợp tác."}]} /></div></div></section>
      <section id="form" className="section cream"><div className="container grid two"><div><SectionHeading title="Form đăng ký hợp tác" /><p className="text-muted">Form demo đang dùng trường chung. Khi làm thật nên bổ sung: đơn vị, khu vực, loại hình hợp tác, nhu cầu và lời nhắn.</p></div><QuoteForm title="Đăng ký hợp tác" /></div></section>
    </main>
  );
}
