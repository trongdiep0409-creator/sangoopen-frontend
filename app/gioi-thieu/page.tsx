import Link from "next/link";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import ProjectCard from "@/components/ProjectCard";
import { categories } from "@/data/products";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description: "Sàn Gỗ Open cung cấp và thi công sàn gỗ, sàn nhựa SPC, sàn xương cá, sàn nhập khẩu và phụ kiện hoàn thiện."
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <div className="eyebrow">Về Sàn Gỗ Open</div>
            <h1>Sàn Gỗ Open – Giải pháp sàn gỗ và sàn nhựa cho nhà ở, đại lý, nhà thầu và công trình</h1>
            <p className="lead" style={{ marginTop: 18 }}>Chúng tôi đồng hành cùng khách hàng từ tư vấn chọn mẫu, khảo sát, báo giá, thi công đến bảo hành sau bàn giao.</p>
            <div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="/san-pham">Xem sản phẩm</Link><Link className="btn ghost" href="/lien-he">Nhận tư vấn chọn sàn</Link></div>
          </div>
          <div className="hero-mini-card" />
        </div>
      </section>

      <section className="section cream"><div className="container grid two"><div><SectionHeading title="Từ vật liệu sàn đến giải pháp hoàn thiện không gian sống" /><p className="text-muted">Sàn Gỗ Open không chỉ bán vật liệu sàn, mà còn tư vấn để khách hàng chọn đúng loại sàn theo nhu cầu sử dụng, phong cách nội thất, ngân sách và điều kiện mặt bằng thực tế.</p></div><div className="card"><h3>Sàn Gỗ Open làm gì?</h3><ul><li>Cung cấp sàn gỗ công nghiệp.</li><li>Cung cấp sàn nhựa SPC.</li><li>Tư vấn chọn sàn theo công trình.</li><li>Thi công và hoàn thiện.</li></ul></div></div></section>

      <section className="section white"><div className="container"><SectionHeading title="Năng lực công ty" /><div className="proof-grid" style={{ marginTop: 0 }}><div className="proof-item"><strong>[X]+</strong><span>Mẫu sàn</span></div><div className="proof-item"><strong>[X]+</strong><span>Công trình</span></div><div className="proof-item"><strong>4</strong><span>Khu vực phục vụ</span></div><div className="proof-item"><strong>[X]+</strong><span>Năm bảo hành</span></div><div className="proof-item"><strong>[X]+</strong><span>Đại lý/đối tác</span></div></div></div></section>

      <section className="section dark"><div className="container"><SectionHeading title="Hệ sinh thái sản phẩm" /><div className="grid three">{categories.map((cat)=><div className="card category-card" key={cat.title}><div><div className="mock-floor" /><h3>{cat.title}</h3><p>{cat.desc}</p></div></div>)}</div></div></section>

      <section className="section charcoal"><div className="container"><SectionHeading title="Giá trị cốt lõi" /><div className="grid four">{["Chất lượng", "Minh bạch", "Tận tâm", "Đúng kỹ thuật"].map((item)=><div className="card" key={item}><div className="card-icon">✓</div><h3>{item}</h3><p>Định hướng mọi tư vấn, báo giá và thi công theo sự rõ ràng, phù hợp thực tế.</p></div>)}</div></div></section>

      <section className="section cream"><div className="container grid two"><div><SectionHeading title="Quy trình làm việc" /><div className="timeline">{["Tiếp nhận nhu cầu", "Tư vấn mẫu", "Khảo sát", "Báo giá", "Thi công nghiệm thu", "Bảo hành"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div className="card"><h3>Đội ngũ tư vấn và thi công</h3><p>Ảnh thật của tư vấn viên, kỹ thuật khảo sát, đội thi công và bộ phận bảo hành nên được bổ sung sau để tăng độ tin cậy.</p></div></div></section>

      <section className="section white"><div className="container"><SectionHeading title="Dự án/công trình tiêu biểu" /><div className="grid three">{projects.map((project)=><ProjectCard key={project.slug} project={project} />)}</div></div></section>

      <section className="section cream"><div className="container"><SectionHeading title="Hệ thống chi nhánh" /><div className="grid four">{["Hà Nội", "Bắc Giang", "Quảng Ninh", "Hải Dương"].map((city)=><div className="card" key={city}><h3>{city}</h3><p>Địa chỉ cần bổ sung dữ liệu thật.</p><a className="btn dark" href="tel:0978191789" style={{marginTop:14}}>Gọi tư vấn</a></div>)}</div></div></section>

      <section className="section white"><div className="container grid two"><div><SectionHeading title="Cam kết với khách hàng" /><div className="grid two">{["Tư vấn đúng nhu cầu", "Báo giá rõ ràng", "Không tư vấn sản phẩm không phù hợp", "Thi công theo quy trình", "Bảo hành theo từng dòng sản phẩm", "Hỗ trợ sau bàn giao"].map((item)=><div className="card" key={item}><strong>✓ {item}</strong></div>)}</div></div><div><SectionHeading title="FAQ" /><FAQ items={[{q:"Sàn Gỗ Open có thi công trọn gói không?",a:"Có, từ tư vấn mẫu, khảo sát, báo giá, cung cấp vật tư đến thi công và bàn giao."},{q:"Có hỗ trợ đại lý/nhà thầu không?",a:"Có, vui lòng gửi thông tin tại trang Hợp tác đại lý / nhà thầu."},{q:"Có bảo hành không?",a:"Có, chính sách phụ thuộc từng dòng sản phẩm và hạng mục thi công."}]} /></div></div></section>

      <CTASection title="Bạn cần tư vấn giải pháp sàn phù hợp cho công trình?" />
    </main>
  );
}
