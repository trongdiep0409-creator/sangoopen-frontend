import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Dự án đã thi công", description: "Công trình thực tế Sàn Gỗ Open đã hoàn thiện cho nhà ở, căn hộ, showroom và văn phòng." };

export default function ProjectsPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Dự án</div><h1>Công trình thực tế Sàn Gỗ Open đã hoàn thiện</h1><p className="lead" style={{ marginTop: 18 }}>Khám phá các dự án sàn gỗ, sàn nhựa, sàn xương cá cho nhà ở, căn hộ, showroom, văn phòng và công trình thương mại.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="#grid">Xem dự án tiêu biểu</Link><Link className="btn ghost" href="/lien-he">Tư vấn công trình tương tự</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container proof-grid"><div className="proof-item"><strong>[X]+</strong><span>Công trình</span></div><div className="proof-item"><strong>[X]+</strong><span>m² đã thi công</span></div><div className="proof-item"><strong>4</strong><span>Khu vực phục vụ</span></div><div className="proof-item"><strong>3+</strong><span>Dòng sản phẩm</span></div><div className="proof-item"><strong>1:1</strong><span>Tư vấn công trình</span></div></div></section>
      <section id="grid" className="section white"><div className="container"><SectionHeading title="Bộ lọc dự án" /><div className="filter-row">{["Nhà ở", "Chung cư", "Showroom", "Văn phòng", "Khách sạn", "Xương cá", "Sàn nhựa", "Sàn gỗ công nghiệp"].map((item,i)=><button className={`filter-chip ${i===0?"active":""}`} key={item}>{item}</button>)}</div><div className="grid three">{projects.map((project)=><ProjectCard key={project.slug} project={project} />)}</div></div></section>
      <section className="section dark"><div className="container grid two"><div><SectionHeading title="Dự án nổi bật" /><div className="card"><h3>{projects[0].title}</h3><p>{projects[0].solution}</p><Link className="btn primary" href={`/du-an/${projects[0].slug}`} style={{ marginTop: 16 }}>Xem case study</Link></div></div><div><SectionHeading title="Quy trình thực hiện công trình" /><div className="timeline">{["Tư vấn", "Khảo sát", "Chọn mẫu", "Báo giá", "Thi công", "Nghiệm thu"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div></div></section>
      <CTASection title="Bạn cần tư vấn loại sàn cho công trình tương tự?" />
    </main>
  );
}
