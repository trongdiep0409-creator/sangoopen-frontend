import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = { title: "Chính sách bảo mật và điều khoản dịch vụ", description: "Chính sách bảo mật thông tin khách hàng và điều khoản sử dụng dịch vụ của Sàn Gỗ Open." };

const privacy = ["Thông tin thu thập", "Mục đích sử dụng", "Phạm vi sử dụng", "Thời gian lưu trữ", "Bảo mật thông tin", "Quyền của khách hàng", "Cách liên hệ yêu cầu chỉnh sửa/xóa thông tin"];
const terms = ["Phạm vi tư vấn", "Báo giá", "Khảo sát", "Thi công", "Thanh toán nếu có", "Bảo hành", "Trách nhiệm hai bên"];

export default function PolicyPage() {
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Chính sách</div><h1>Chính sách bảo mật và điều khoản sử dụng dịch vụ</h1><p className="lead" style={{ marginTop: 18 }}>Sàn Gỗ Open cam kết bảo mật thông tin khách hàng khi tư vấn, báo giá, khảo sát, thi công và hỗ trợ sau bán.</p></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container grid two"><div><SectionHeading title="Chính sách bảo mật" /><div className="grid one">{privacy.map((item)=><div className="card" key={item}><h3>{item}</h3><p>Nội dung chi tiết cần được rà soát pháp lý và cập nhật theo chính sách thực tế của doanh nghiệp.</p></div>)}</div></div><div><SectionHeading title="Điều khoản dịch vụ" /><div className="grid one">{terms.map((item)=><div className="card" key={item}><h3>{item}</h3><p>Quy định cụ thể cần đồng bộ với quy trình tư vấn, báo giá, khảo sát, thi công và bảo hành.</p></div>)}</div></div></div></section>
      <section className="section white"><div className="container"><SectionHeading title="FAQ chính sách" /><FAQ items={[{q:"Thông tin khách hàng dùng để làm gì?",a:"Dùng để tư vấn, báo giá, khảo sát, thi công và hỗ trợ sau bán."},{q:"Khách có thể yêu cầu chỉnh sửa thông tin không?",a:"Có, khách có thể liên hệ hotline/Zalo/email để yêu cầu chỉnh sửa hoặc xóa thông tin theo quy trình."},{q:"Điều khoản có thể thay đổi không?",a:"Có thể cập nhật theo chính sách thực tế và quy định pháp luật hiện hành."}]} /></div></section>
      <section className="section dark"><div className="container"><div className="form-card"><h2>Nếu cần hỏi về bảo mật hoặc điều khoản, liên hệ hotline/Zalo</h2><p className="text-soft" style={{ marginTop: 12 }}>0978.191.789 · 0975.408.565</p></div></div></section>
    </main>
  );
}
