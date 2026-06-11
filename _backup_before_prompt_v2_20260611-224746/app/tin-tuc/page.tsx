import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import BlogCard from "@/components/BlogCard";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import QuoteForm from "@/components/QuoteForm";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Cẩm nang chọn sàn gỗ, sàn nhựa và thi công",
  description: "Tổng hợp kiến thức chọn sàn, kỹ thuật sàn gỗ, sàn nhựa SPC, thi công, bảo hành và báo giá."
};

const tags = ["Sàn gỗ công nghiệp", "Sàn nhựa SPC", "Sàn xương cá", "Báo giá", "Thi công", "Chọn màu sàn", "Sàn bị phồng", "Hèm khóa"];
const cats = ["Tư vấn chọn sàn", "Kỹ thuật sàn gỗ", "Sàn nhựa SPC", "Thi công và bảo hành", "So sánh vật liệu", "Báo giá và kinh nghiệm mua hàng"];

export default function BlogPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Cẩm nang</div><h1>Cẩm nang chọn sàn gỗ, sàn nhựa và thi công sàn cho từng không gian</h1><p className="lead" style={{ marginTop: 18 }}>Tổng hợp kiến thức, kinh nghiệm thực tế và hướng dẫn chọn sàn giúp khách hàng hiểu đúng về vật liệu, độ bền, chi phí, kỹ thuật thi công, bảo hành và cách bảo quản sau khi sử dụng.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="/lien-he">Tư vấn chọn sàn phù hợp</Link><Link className="btn ghost" href="/san-pham">Xem sản phẩm</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container"><div className="form-card"><input className="input" placeholder="Nhập từ khóa: sàn gỗ, sàn nhựa, sàn bị phồng, báo giá, thi công..." /><div className="filter-row" style={{ marginTop: 14, marginBottom: 0 }}>{tags.map((tag)=><span className="filter-chip" key={tag}>{tag}</span>)}</div></div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="Chuyên mục cẩm nang" /><div className="grid three">{cats.map((cat)=><div className="card" key={cat}><div className="card-icon">#</div><h3>{cat}</h3><p>Cụm nội dung hỗ trợ SEO và dẫn khách về sản phẩm/dịch vụ liên quan.</p></div>)}</div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Bài viết nổi bật" /><div className="grid four">{posts.map((post)=><BlogCard key={post.slug} post={post} />)}</div></div></section>
      <section className="section white"><div className="container grid two" style={{ alignItems: "start" }}><div><SectionHeading title="Cẩm nang theo nhu cầu khách hàng" /><div className="grid two">{["Tôi chọn sàn cho nhà ở", "Tôi quan tâm độ bền", "Tôi cần biết giá", "Tôi chuẩn bị thi công", "Tôi là đại lý/nhà thầu"].map((item)=><div className="card" key={item}><h3>{item}</h3><p>Gợi ý bài viết và sản phẩm liên quan theo từng nhu cầu.</p></div>)}</div></div><QuoteForm title="Chưa biết chọn loại sàn nào?" /></div></section>
      <section className="section dark"><div className="container"><SectionHeading title="Chủ đề SEO chính" /><div className="grid four">{["Sàn gỗ công nghiệp", "Sàn nhựa SPC", "Thi công sàn gỗ", "Báo giá sàn"].map((topic)=><div className="card" key={topic}><h3>{topic}</h3><p>Cụm bài sẽ liên kết nội bộ về danh mục sản phẩm và trang báo giá.</p></div>)}</div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="FAQ trang cẩm nang" /><FAQ items={[{q:"Nên đọc bài nào trước?",a:"Bắt đầu với bài so sánh sàn gỗ và sàn nhựa, sau đó đọc bài báo giá và kỹ thuật thi công."},{q:"Có tư vấn kỹ thuật qua Zalo không?",a:"Có, bạn có thể gửi ảnh mặt bằng và nhu cầu qua Zalo."},{q:"Bài viết có dẫn về sản phẩm không?",a:"Có, các bài chi tiết nên có CTA và sản phẩm/dịch vụ liên quan để tăng chuyển đổi."}]} /></div></section>
      <CTASection title="Đọc xong vẫn chưa biết chọn loại sàn nào?" />
    </main>
  );
}
