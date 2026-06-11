import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ProjectCard from "@/components/ProjectCard";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";
import { products } from "@/data/products";

export async function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const project = projects.find((p)=>p.slug===slug); return { title: project?.title || "Chi tiết dự án", description: project?.solution }; }

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p)=>p.slug===slug) || projects[0];
  const related = projects.filter((p)=>p.slug!==project.slug).slice(0,3);
  return (
    <main>
      <Breadcrumb items={[{label:"Trang chủ",href:"/"},{label:"Dự án",href:"/du-an"},{label:project.title}]} />
      <section className="section cream" style={{ paddingTop: 24 }}><div className="container"><h1 style={{ color: "#111" }}>{project.title}</h1><div className="grid six" style={{ marginTop: 24 }}>{[["Khu vực",project.location],["Loại công trình",project.type],["Diện tích",project.area],["Loại sàn",project.floor],["Thời gian",project.duration],["Hạng mục",project.scope]].map(([k,v])=><div className="card" key={k}><strong>{k}</strong><p>{v}</p></div>)}</div><div className="hero-mini-card" style={{ marginTop: 28, minHeight: 360 }} /></div></section>
      <section className="section white"><div className="container grid two"><div><h2>Bối cảnh công trình</h2><p className="text-muted" style={{ marginTop: 14 }}>{project.challenge}</p></div><div><h2>Giải pháp vật liệu</h2><p className="text-muted" style={{ marginTop: 14 }}>{project.solution}</p><Link className="btn primary" href={`/san-pham/${products[0].slug}`} style={{ marginTop: 18 }}>Xem sản phẩm đã dùng</Link></div></div></section>
      <section className="section cream"><div className="container grid two"><div><h2>Quy trình thi công</h2><div className="timeline" style={{ marginTop: 24 }}>{["Khảo sát", "Chuẩn bị mặt bằng", "Lắp đặt", "Xử lý len/nẹp", "Vệ sinh", "Nghiệm thu"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><h2>Hình ảnh thực tế</h2><div className="grid two" style={{ marginTop: 24 }}>{["Trước thi công", "Trong quá trình", "Sau hoàn thiện", "Cận cảnh len/nẹp"].map((item)=><div className="card" key={item}><div className="mock-floor" /><strong>{item}</strong></div>)}</div></div></div></section>
      <section className="section white"><div className="container"><h2>Sản phẩm đã sử dụng</h2><div className="grid three" style={{ marginTop: 24 }}><ProductCard product={products[0]} /></div></div></section>
      <section className="section cream"><div className="container"><h2>Dự án liên quan</h2><div className="grid three" style={{ marginTop: 24 }}>{related.map((item)=><ProjectCard key={item.slug} project={item} />)}</div></div></section>
      <CTASection title="Bạn muốn tư vấn công trình tương tự?" />
    </main>
  );
}
