import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Thi công sàn gỗ trọn gói", description: "Dịch vụ thi công sàn gỗ trọn gói cho nhà ở, showroom, văn phòng và công trình." };

export default function InstallationPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Dịch vụ thi công</div><h1>Thi công sàn gỗ trọn gói cho nhà ở, showroom, văn phòng và công trình</h1><p className="lead" style={{ marginTop: 18 }}>Sàn Gỗ Open hỗ trợ tư vấn mẫu, khảo sát mặt bằng, báo giá vật tư – phụ kiện – nhân công và thi công hoàn thiện sàn gỗ, sàn nhựa theo nhu cầu thực tế của từng công trình.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="/lien-he">Đặt lịch khảo sát</Link><Link className="btn ghost" href="/bao-gia">Nhận báo giá thi công</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container grid two"><div><SectionHeading title="Dịch vụ thi công sàn gỗ là gì?" /><p className="text-muted">Dịch vụ bao gồm tư vấn vật liệu, khảo sát mặt bằng, cung cấp sàn, phụ kiện, lớp lót, thi công, vệ sinh, nghiệm thu và hỗ trợ bảo hành sau bàn giao.</p></div><div><SectionHeading title="Ai cần dịch vụ này?" /><div className="grid two">{["Chủ nhà mới xây/sửa nhà", "Chủ căn hộ", "Showroom/văn phòng", "Nhà thầu/kiến trúc sư", "Đại lý cần đội thi công"].map((item)=><div className="card" key={item}>{item}</div>)}</div></div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="Vấn đề khi thi công sai kỹ thuật" /><div className="grid three">{["Sàn phồng rộp", "Hở mép", "Kêu cót két", "Phát sinh chi phí", "Nền không phẳng", "Bảo hành không rõ"].map((item)=><div className="card" key={item}><div className="card-icon">!</div><h3>{item}</h3><p>Cần kiểm soát từ khâu khảo sát, vật tư đến nghiệm thu.</p></div>)}</div></div></section>
      <section className="section dark"><div className="container"><SectionHeading title="Giải pháp thi công của Sàn Gỗ Open" desc="Tư vấn đúng vật liệu, kiểm tra nền, chọn phụ kiện, thi công đúng quy trình và nghiệm thu rõ ràng." /><div className="grid four">{["Khảo sát mặt bằng", "Tư vấn vật liệu", "Cung cấp sàn", "Cung cấp xốp lót/len/nẹp", "Thi công", "Vệ sinh", "Nghiệm thu", "Bảo hành"].map((item)=><div className="card" key={item}>✓ {item}</div>)}</div></div></section>
      <section className="section cream"><div className="container grid two"><div><SectionHeading title="Quy trình thi công" /><div className="timeline">{["Tiếp nhận nhu cầu", "Khảo sát mặt bằng", "Báo giá vật tư/phụ kiện/nhân công", "Chuẩn bị vật tư", "Thi công hoàn thiện", "Nghiệm thu và bàn giao"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><SectionHeading title="Tiêu chí nghiệm thu" /><div className="table-wrap"><table><tbody>{["Độ phẳng", "Khe hở", "Mép len/nẹp", "Tiếng kêu", "Vệ sinh", "Hướng dẫn sử dụng"].map((item)=><tr key={item}><td><strong>{item}</strong></td><td>Kiểm tra rõ trước khi bàn giao.</td></tr>)}</tbody></table></div></div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="Bảng giá tham khảo" /><div className="table-wrap"><table><thead><tr><th>Hạng mục</th><th>Giá tham khảo</th><th>Ghi chú</th></tr></thead><tbody><tr><td>Vật tư sàn</td><td>Theo dòng sản phẩm</td><td>Cần xác nhận mẫu</td></tr><tr><td>Phụ kiện</td><td>Theo thực tế</td><td>Len/nẹp/lớp lót</td></tr><tr><td>Nhân công</td><td>Theo khu vực</td><td>Phụ thuộc mặt bằng</td></tr></tbody></table></div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Dự án thi công thực tế" /><div className="grid three">{projects.map((project)=><ProjectCard key={project.slug} project={project} />)}</div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="FAQ thi công" /><FAQ items={[{q:"Thi công mất bao lâu?",a:"Tùy diện tích và mặt bằng. Căn hộ thông thường có thể hoàn thiện trong 1–3 ngày."},{q:"Có cần khảo sát trước không?",a:"Nên khảo sát để kiểm tra nền, phụ kiện và phương án hoàn thiện."},{q:"Giá đã gồm phụ kiện chưa?",a:"Cần xem báo giá chi tiết để biết đã gồm len, nẹp, lớp lót và nhân công hay chưa."}]} /></div></section>
      <CTASection title="Bạn cần đặt lịch khảo sát thi công sàn gỗ?" />
    </main>
  );
}
