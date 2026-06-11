import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Về Sàn Gỗ Open - Tư vấn và thi công sàn hoàn thiện bền vững",
  description:
    "Tìm hiểu Sàn Gỗ Open, triết lý tư vấn vật tư thật, thi công đúng kỹ thuật và quy trình kiểm soát nền, phụ kiện, bảo hành cho công trình.",
};

const capabilities = [
  ["Tư vấn theo mặt bằng", "Không chọn sàn theo cảm tính, mà dựa trên diện tích, ánh sáng, độ ẩm và thói quen sử dụng."],
  ["Kiểm soát kỹ thuật nền", "Đánh giá độ phẳng, độ ẩm, khe giãn nở, lớp lót và phụ kiện trước khi thi công."],
  ["Thi công trọn gói", "Bóc tách rõ vật tư sàn, nẹp, len, lớp lót, nhân công và điều kiện nghiệm thu."],
  ["Bảo hành rõ ràng", "Cam kết theo từng dòng sản phẩm và hạng mục thi công thực tế, tránh lời hứa chung chung."],
];

const values = [
  "Vật tư thật, nguồn gốc rõ",
  "Tư vấn đúng nhu cầu sử dụng",
  "Bóc tách chi phí minh bạch",
  "Thi công đúng quy trình",
  "Đồng hành sau bàn giao",
];

export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="reveal-up">
            <p className="eyebrow">Về Sàn Gỗ Open</p>
            <h1>Sàn Gỗ Open – Đơn vị tư vấn và thi công sàn hoàn thiện theo tiêu chuẩn bền vững</h1>
            <p className="lead">
              Chúng tôi không chỉ bán một tấm sàn. Sàn Gỗ Open thiết kế giải pháp nền hoàn thiện phù hợp với công trình, ngân sách và trải nghiệm sử dụng lâu dài của từng khách hàng.
            </p>
            <div className="btn-row">
              <Link className="btn primary" href="/lien-he">Gửi mặt bằng để được tư vấn</Link>
              <Link className="btn ghost-dark" href="/du-an">Xem dự án đã thi công</Link>
            </div>
          </div>
          <div className="about-statement reveal-up delay-1">
            <span>Brand Philosophy</span>
            <h2>Không bán vật liệu rời rạc. Chúng tôi xây một nền hoàn thiện bền cho không gian sống.</h2>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">Câu chuyện thương hiệu</p>
            <h2>Vì sao Sàn Gỗ Open tập trung vào vật tư thật, tư vấn thật và thi công đúng kỹ thuật?</h2>
          </div>
          <div className="story-copy">
            <p>
              Rất nhiều công trình xuống cấp không phải vì khách chọn màu xấu, mà vì chọn sai cấu hình sàn, bỏ qua độ ẩm nền, lớp lót, phụ kiện và quy trình thi công. Sàn Gỗ Open ra đời với định hướng làm rõ toàn bộ các yếu tố đó trước khi khách xuống tiền.
            </p>
            <p>
              Mỗi đề xuất vật tư đều cần trả lời ba câu hỏi: phù hợp không gian nào, chịu được điều kiện sử dụng ra sao và tổng chi phí hoàn thiện có minh bạch không.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container section-center">
          <p className="eyebrow">Năng lực cốt lõi</p>
          <h2>Năng lực giúp công trình bền hơn sau khi bàn giao</h2>
          <div className="grid four mt-40">
            {capabilities.map(([title, desc], index) => (
              <article className="dark-card reveal-card" key={title}>
                <span className="num">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="quy-trinh" className="section cream">
        <div className="container split-feature">
          <div>
            <p className="eyebrow">Quy trình nội bộ</p>
            <h2>Từ tư vấn mẫu đến nghiệm thu đều cần có tiêu chí rõ</h2>
            <p>Trang “Về chúng tôi” nên làm nhiệm vụ xây niềm tin, khác hoàn toàn trang chủ. Vì vậy nội dung tập trung vào phương pháp làm việc, tiêu chuẩn kỹ thuật và cam kết chất lượng.</p>
          </div>
          <div className="vertical-steps">
            {[
              "Tiếp nhận mặt bằng, diện tích và nhu cầu sử dụng",
              "Đề xuất cấu hình sàn, lớp lót và phụ kiện",
              "Khảo sát nền, độ ẩm, cốt cửa và điểm kết thúc",
              "Bóc tách báo giá rõ vật tư – phụ kiện – nhân công",
              "Thi công, nghiệm thu và hướng dẫn sử dụng",
            ].map((item, index) => (
              <div className="step-line" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cam-ket" className="section dark">
        <div className="container grid two align-start">
          <div>
            <p className="eyebrow">Cam kết chất lượng</p>
            <h2>5 nguyên tắc không thỏa hiệp khi tư vấn và thi công</h2>
          </div>
          <div className="value-list">
            {values.map((item) => <div key={item}>✓ {item}</div>)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container form-card center-card">
          <p className="eyebrow">Bắt đầu từ mặt bằng thực tế</p>
          <h2>Gửi mặt bằng để được tư vấn loại sàn phù hợp</h2>
          <p>Đội ngũ Sàn Gỗ Open sẽ gợi ý dòng sàn, màu sắc, phụ kiện và cấu hình hoàn thiện theo từng không gian.</p>
          <Link className="btn primary" href="/lien-he">Gửi yêu cầu tư vấn</Link>
        </div>
      </section>
    </main>
  );
}
