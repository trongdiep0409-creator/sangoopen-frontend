import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CostEstimator from "@/components/CostEstimator";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = { title: "Báo giá sàn gỗ, sàn nhựa theo m²", description: "Bảng tính dự toán và form nhận báo giá sàn gỗ, sàn nhựa rõ vật tư, phụ kiện và thi công." };

export default function PricingPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Báo giá</div><h1>Báo giá sàn gỗ, sàn nhựa theo m² rõ vật tư, phụ kiện và thi công</h1><p className="lead" style={{ marginTop: 18 }}>Nhận dự toán chi phí sàn theo diện tích, loại sàn, phụ kiện, lớp lót, nhân công và điều kiện mặt bằng thực tế.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="#du-toan">Tính thử chi phí</Link><Link className="btn ghost" href="#form">Gửi yêu cầu báo giá</Link></div></div><div className="hero-mini-card" /></div></section>
      <section id="du-toan" className="section cream"><div className="container"><SectionHeading title="Bảng tính dự toán động" desc="Cho khách chọn loại sàn, kéo diện tích, chọn lớp lót và xem bóc tách vật tư, hao hụt, phụ kiện, nhân công." /><CostEstimator /></div></section>
      <section className="section white"><div className="container"><SectionHeading title="Các yếu tố ảnh hưởng đến giá" /><div className="grid four">{["Loại sàn", "Độ dày", "Xuất xứ/thương hiệu", "Diện tích", "Phụ kiện", "Mặt bằng", "Khu vực thi công", "Yêu cầu hoàn thiện"].map((item)=><div className="card" key={item}><h3>{item}</h3><p>Yếu tố cần xác nhận trước khi chốt báo giá chính xác.</p></div>)}</div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Bảng giá theo nhóm sản phẩm" /><div className="table-wrap"><table><thead><tr><th>Nhóm</th><th>Giá tham khảo</th><th>Ghi chú</th></tr></thead><tbody>{[["Sàn gỗ công nghiệp","Từ [X]đ/m²","Theo thương hiệu, độ dày"],["Sàn nhựa SPC","Từ [X]đ/m²","Theo độ dày, lớp bề mặt"],["Sàn xương cá","Từ [X]đ/m²","Theo dòng và kiểu lát"],["Sàn nhập khẩu","Từ [X]đ/m²","Theo lô hàng"],["Phụ kiện","Theo thực tế","Len, nẹp, lớp lót"],["Nhân công","Theo khu vực","Tùy mặt bằng"]].map((r)=><tr key={r[0]}><td><strong>{r[0]}</strong></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div><p className="text-muted" style={{ marginTop: 12 }}>Giá tham khảo, cần xác nhận theo sản phẩm thực tế.</p></div></section>
      <section className="section white"><div className="container grid two"><div><SectionHeading title="Báo giá trọn gói gồm những gì?" /><div className="grid two">{["Vật tư sàn", "Phụ kiện", "Xốp/lớp lót", "Nhân công", "Vận chuyển nếu có", "Hạng mục phát sinh nếu có"].map((item)=><div className="card" key={item}>✓ {item}</div>)}</div></div><div><SectionHeading title="Cách nhận báo giá chính xác" /><div className="timeline">{["Gửi diện tích", "Gửi ảnh mặt bằng", "Chọn dòng sàn", "Nhận báo giá"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div></div></section>
      <section id="form" className="section dark"><div className="container grid two"><div><SectionHeading title="Dự án/báo giá mẫu" /><div className="grid one">{["Căn hộ 60m²", "Nhà phố 100m²", "Showroom 150m²"].map((item)=><div className="card" key={item}><h3>{item}</h3><p>Ví dụ bóc tách sẽ được cập nhật bằng dữ liệu báo giá thật.</p></div>)}</div></div><QuoteForm title="Form nhận báo giá theo m²" /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="FAQ báo giá" /><FAQ items={[{q:"Giá/m² đã gồm phụ kiện chưa?",a:"Cần xem báo giá chi tiết. Nên tách vật tư, phụ kiện, lớp lót và nhân công."},{q:"Có phát sinh không?",a:"Có thể phát sinh nếu mặt bằng cần xử lý hoặc yêu cầu hoàn thiện khác với ban đầu."},{q:"Có cần khảo sát không?",a:"Nên khảo sát hoặc gửi ảnh để báo giá chính xác hơn."}]} /></div></section>
    </main>
  );
}
