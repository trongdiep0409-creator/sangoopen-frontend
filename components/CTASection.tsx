import QuoteForm from "./QuoteForm";

export default function CTASection({ title, desc }: { title: string; desc?: string }) {
  return (
    <section className="section dark">
      <div className="container grid two" style={{ alignItems: "center" }}>
        <div>
          <div className="eyebrow">Tư vấn & báo giá</div>
          <h2>{title}</h2>
          {desc && <p className="lead" style={{ marginTop: 16 }}>{desc}</p>}
          <div className="trust-list">
            <div className="trust-item">Báo giá rõ vật tư, phụ kiện và nhân công</div>
            <div className="trust-item">Tư vấn theo mặt bằng thực tế</div>
            <div className="trust-item">Hỗ trợ Hà Nội, Bắc Giang, Quảng Ninh, Hải Dương</div>
            <div className="trust-item">Gọi/Zalo nhanh: 0978.191.789</div>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
