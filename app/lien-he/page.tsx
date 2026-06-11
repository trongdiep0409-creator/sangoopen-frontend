import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = { title: "Liên hệ", description: "Liên hệ Sàn Gỗ Open để nhận tư vấn mẫu sàn và báo giá theo m²." };

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Liên hệ</div><h1>Nhận tư vấn mẫu sàn và báo giá theo m² cho công trình của bạn</h1><p className="lead" style={{ marginTop: 18 }}>Gửi diện tích, khu vực thi công và loại sàn quan tâm. Sàn Gỗ Open sẽ hỗ trợ tư vấn dòng sàn phù hợp, dự toán vật tư – phụ kiện – thi công và phương án triển khai tối ưu.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="#form">Gửi yêu cầu báo giá</Link><a className="btn ghost" href="tel:0978191789">Gọi/Zalo tư vấn nhanh</a></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Khối liên hệ nhanh" /><div className="grid four">{["Gọi tư vấn nhanh", "Nhắn Zalo gửi ảnh mặt bằng", "Gửi yêu cầu báo giá", "Hợp tác đại lý / nhà thầu"].map((item)=><div className="card" key={item}><div className="card-icon">☎</div><h3>{item}</h3><p>Chọn kênh liên hệ phù hợp với nhu cầu của bạn.</p></div>)}</div></div></section>
      <section id="form" className="section white"><div className="container grid two"><QuoteForm title="Form báo giá chính" /><div><SectionHeading title="Thông tin liên hệ chính thức" /><div className="card"><p><strong>Thương hiệu:</strong> Sàn Gỗ Open</p><p><strong>Pháp nhân:</strong> Cần bổ sung dữ liệu thật</p><p><strong>Hotline:</strong> 0978.191.789 · 0975.408.565</p><p><strong>Email:</strong> lienhe@sangoopen.vn</p><p><strong>Giờ làm việc:</strong> 8:00–18:00</p><p><strong>Mã số thuế:</strong> Cần bổ sung nếu công khai</p></div></div></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Hệ thống chi nhánh" /><div className="grid four">{["Hà Nội", "Bắc Giang", "Quảng Ninh", "Hải Dương"].map((city)=><div className="card" key={city}><h3>{city}</h3><p>Địa chỉ cần bổ sung dữ liệu thật.</p><div className="btn-row" style={{ marginTop: 14 }}><a className="btn dark" href="tel:0978191789">Gọi</a><a className="btn light-ghost" href="#map">Chỉ đường</a></div></div>)}</div></div></section>
      <section id="map" className="section white"><div className="container"><SectionHeading title="Google Maps" desc="Khi có địa chỉ chính xác, thay khối placeholder này bằng iframe Google Maps hoặc tab chọn khu vực." /><div className="hero-mini-card" style={{ minHeight: 380 }} /></div></section>
      <section className="section cream"><div className="container"><SectionHeading title="Khách nên liên hệ khi nào?" /><div className="grid three">{["Tư vấn chọn mẫu", "Báo giá theo diện tích", "Khảo sát mặt bằng", "Thi công trọn gói", "Bảo hành/hỗ trợ sau bán", "Hợp tác đại lý/nhà thầu"].map((item)=><div className="card" key={item}><h3>{item}</h3><p>Gửi thông tin để đội ngũ Sàn Gỗ Open phản hồi theo nhu cầu.</p></div>)}</div></div></section>
      <section className="section dark"><div className="container grid two"><div><SectionHeading title="Quy trình phản hồi" /><div className="timeline">{["Tiếp nhận thông tin", "Tư vấn mẫu", "Báo giá/khảo sát", "Chốt phương án"].map((step)=><div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}</div></div><div><SectionHeading title="FAQ liên hệ" /><FAQ items={[{q:"Bao lâu thì phản hồi?",a:"Thông thường đội ngũ sẽ phản hồi trong giờ làm việc sau khi nhận đủ thông tin."},{q:"Cần chuẩn bị thông tin gì?",a:"Diện tích, khu vực, loại công trình, loại sàn quan tâm và ảnh mặt bằng nếu có."},{q:"Có gửi ảnh qua Zalo được không?",a:"Có, khách hàng có thể gửi ảnh mặt bằng qua Zalo để tư vấn nhanh hơn."}]} /></div></div></section>
      <section className="section cream"><div className="container"><div className="form-card"><h2>Sẵn sàng chọn mẫu sàn phù hợp cho công trình của bạn?</h2><Link href="#form" className="btn primary" style={{ marginTop: 18 }}>Nhận báo giá theo m²</Link></div></div></section>
    </main>
  );
}
