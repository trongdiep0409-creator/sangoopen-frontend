import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = { title: "Chính sách bảo hành", description: "Chính sách bảo hành sản phẩm và thi công tại Sàn Gỗ Open." };

export default function WarrantyPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Chính sách bảo hành</div><h1>Chính sách bảo hành sản phẩm và thi công tại Sàn Gỗ Open</h1><p className="lead" style={{ marginTop: 18 }}>Sàn Gỗ Open công bố chính sách bảo hành theo từng dòng sản phẩm, điều kiện sử dụng và hạng mục thi công thực tế.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="#form">Liên hệ bảo hành</Link><Link className="btn ghost" href="/san-pham">Xem sản phẩm</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Sản phẩm/hạng mục được bảo hành" /><div className="table-wrap"><table><thead><tr><th>Hạng mục</th><th>Thời gian</th><th>Ghi chú</th></tr></thead><tbody>{["Sàn gỗ công nghiệp", "Sàn nhựa SPC", "Sàn xương cá", "Phụ kiện", "Thi công"].map((item)=><tr key={item}><td><strong>{item}</strong></td><td>[X] năm</td><td>Theo từng dòng sản phẩm/hạng mục thực tế</td></tr>)}</tbody></table></div></div></section>
      <section className="section white"><div className="container grid two"><div><SectionHeading title="Điều kiện được bảo hành" /><div className="grid two">{["Sản phẩm lỗi do nhà sản xuất", "Thi công theo đúng quy trình", "Sử dụng đúng hướng dẫn", "Còn hóa đơn/phiếu bảo hành nếu có"].map((item)=><div className="card" key={item}>✓ {item}</div>)}</div></div><div><SectionHeading title="Trường hợp không bảo hành" /><div className="grid two">{["Ngập nước kéo dài", "Tự ý tháo lắp", "Tác động vật nhọn/nặng", "Sử dụng sai điều kiện", "Nền ẩm không xử lý"].map((item)=><div className="card" key={item}>! {item}</div>)}</div></div></div></section>
      <section className="section dark"><div className="container grid two"><div><SectionHeading title="Quy trình yêu cầu bảo hành" /><div className="timeline">{["Gửi thông tin", "Kiểm tra", "Xác nhận nguyên nhân", "Hỗ trợ xử lý"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><SectionHeading title="Hướng dẫn sử dụng và bảo quản" /><div className="grid two">{["Vệ sinh bằng khăn ẩm vừa phải", "Tránh ngập nước kéo dài", "Kê lót chân đồ nặng", "Kiểm soát độ ẩm"].map((item)=><div className="card" key={item}>{item}</div>)}</div></div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="FAQ bảo hành" /><FAQ items={[{q:"Có cần phiếu bảo hành không?",a:"Nên lưu hóa đơn/phiếu bảo hành nếu có để đối chiếu thông tin."},{q:"Ngập nước có được bảo hành không?",a:"Ngập nước kéo dài thường không thuộc điều kiện bảo hành."},{q:"Liên hệ bảo hành thế nào?",a:"Gửi thông tin, ảnh hiện trạng và mã sản phẩm qua form hoặc hotline/Zalo."}]} /></div></section>
      <section id="form" className="section white"><div className="container grid two"><div><SectionHeading title="CTA liên hệ bảo hành" /><p className="text-muted">Form demo. Khi nối Backend, trường ảnh hiện trạng có thể chuyển sang upload hoặc gửi qua Zalo.</p></div><QuoteForm title="Gửi yêu cầu bảo hành" /></div></section>
    </main>
  );
}
