import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import ProjectCard from "@/components/ProjectCard";
import VirtualRoomSimulator from "@/components/VirtualRoomSimulator";
import CostEstimator from "@/components/CostEstimator";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { categories, products } from "@/data/products";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

const problems = [
  "Không biết nên chọn sàn gỗ hay sàn nhựa.",
  "Sợ sàn phồng rộp, cong vênh, hở mép.",
  "Lo thi công phát sinh chi phí.",
  "Không rõ nguồn gốc, bảo hành và chất lượng sản phẩm."
];

const solutions = [
  "Nhà ở/chung cư: sàn dễ vệ sinh, ấm chân, màu hài hòa nội thất.",
  "Showroom/văn phòng: sàn chịu mài mòn, thi công nhanh.",
  "Công trình cao cấp: sàn xương cá, vân gỗ sang trọng.",
  "Khu vực dễ ẩm: sàn nhựa SPC hoặc dòng chịu ẩm phù hợp."
];

const why = [
  "Sản phẩm có nguồn gốc rõ ràng.",
  "Tư vấn theo từng không gian.",
  "Đội ngũ thi công có quy trình.",
  "Nhiều mẫu mã và phân khúc.",
  "Bảo hành, hỗ trợ sau bán rõ ràng."
];

const faqs = [
  { q: "Sàn gỗ công nghiệp có bị phồng rộp không?", a: "Có thể xảy ra nếu nền ẩm, ngập nước kéo dài hoặc thi công thiếu khe giãn nở. Vì vậy cần chọn đúng loại sàn và thi công đúng kỹ thuật." },
  { q: "Sàn nhựa SPC có phù hợp nhà ở không?", a: "Có. Sàn nhựa SPC phù hợp nhiều không gian, đặc biệt khu vực cần khả năng chịu ẩm và thi công nhanh." },
  { q: "Giá thi công tính thế nào?", a: "Giá phụ thuộc vật tư, diện tích, phụ kiện, lớp lót, nhân công, vận chuyển và điều kiện mặt bằng." },
  { q: "Có cần khảo sát trước khi báo giá không?", a: "Nên khảo sát hoặc gửi ảnh mặt bằng để báo giá chính xác hơn, đặc biệt với công trình có nền phức tạp." },
  { q: "Có bảo hành không?", a: "Có. Thời gian và điều kiện bảo hành theo từng dòng sản phẩm và hạng mục thi công thực tế." },
  { q: "Có hỗ trợ đại lý/nhà thầu không?", a: "Có. Sàn Gỗ Open có trang hợp tác riêng cho đại lý, nhà thầu, kiến trúc sư và đội thi công." }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Sàn gỗ · Sàn nhựa · Thi công trọn gói</div>
            <h1>Sàn gỗ & sàn nhựa chính hãng cho nhà ở, showroom và công trình cao cấp</h1>
            <p className="lead" style={{ marginTop: 22 }}>
              Sàn Gỗ Open cung cấp và thi công sàn gỗ công nghiệp, sàn nhựa SPC, sàn xương cá,
              sàn nhập khẩu và phụ kiện hoàn thiện, giúp khách hàng chọn đúng mẫu sàn theo không gian,
              ngân sách và nhu cầu sử dụng thực tế.
            </p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link href="/bao-gia" className="btn primary">Nhận báo giá theo m²</Link>
              <Link href="/san-pham" className="btn ghost">Xem mẫu sàn thực tế</Link>
            </div>
            <div className="trust-list">
              <div className="trust-item">Tư vấn chọn mẫu theo công trình</div>
              <div className="trust-item">Hỗ trợ thi công trọn gói</div>
              <div className="trust-item">Báo giá rõ vật tư, phụ kiện và nhân công</div>
              <div className="trust-item">Bảo hành theo từng dòng sản phẩm</div>
            </div>
          </div>
          <div className="hero-card" aria-label="Phối cảnh sàn gỗ phòng khách">
            <div className="room-render" />
            <div className="float-note">
              <span>Phòng khách</span>
              <span>Showroom</span>
              <span>Căn hộ</span>
              <span>Văn phòng</span>
            </div>
          </div>
        </div>
      </section>

      <div className="proof-bar">
        <div className="container proof-grid">
          <div className="proof-item"><strong>[X]+</strong><span>Mẫu sàn</span></div>
          <div className="proof-item"><strong>[X]+</strong><span>Công trình</span></div>
          <div className="proof-item"><strong>4</strong><span>Khu vực phục vụ</span></div>
          <div className="proof-item"><strong>[X]</strong><span>Bảo hành theo dòng</span></div>
          <div className="proof-item"><strong>1:1</strong><span>Tư vấn theo mặt bằng</span></div>
        </div>
      </div>

      <section className="section cream">
        <div className="container">
          <SectionHeading title="Chọn sai sàn có thể khiến công trình xuống cấp chỉ sau vài năm" desc="Khách hàng thường không chỉ cần một mẫu sàn đẹp, mà cần một giải pháp phù hợp điều kiện sử dụng thực tế." />
          <div className="grid four">
            {problems.map((item, i) => <div className="card" key={item}><div className="card-icon">0{i+1}</div><h3>{item}</h3><p>Đây là vấn đề cần xử lý trước khi quyết định mua vật tư và thi công.</p></div>)}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <SectionHeading title="Tư vấn đúng loại sàn cho từng không gian, ngân sách và nhu cầu sử dụng" desc="Sàn Gỗ Open bắt đầu từ nhu cầu thực tế: khu vực sử dụng, độ ẩm, phong cách nội thất, ngân sách và thời gian thi công." href="/lien-he" cta="Tôi muốn được tư vấn chọn sàn" />
          <div className="grid four">
            {solutions.map((item, i) => <div className="card" key={item}><div className="card-icon">✓</div><h3>Giải pháp {i+1}</h3><p>{item}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SectionHeading eyebrow="Danh mục" title="Chọn dòng sàn phù hợp với công trình của bạn" desc="Các nhóm sản phẩm chính được thiết kế để khách hàng xem nhanh, so sánh nhanh và đi vào trang chi tiết khi cần báo giá." />
          <div className="grid three">
            {categories.map((cat) => (
              <Link href="/san-pham" className="card category-card" key={cat.title}>
                <div>
                  <div className="mock-floor" />
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </div>
                <span className="text-gold">Xem danh mục →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section charcoal">
        <div className="container">
          <SectionHeading title="Nhấp chọn mẫu sàn và xem phối cảnh thực tế" desc="Demo tương tác giúp khách hàng hình dung màu sàn trong không gian trước khi nhận mẫu thực tế tại nhà." />
          <VirtualRoomSimulator />
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <SectionHeading title="Mẫu sàn được khách hàng quan tâm nhiều" desc="Dữ liệu mẫu để dựng giao diện. Khi nối WordPress/WooCommerce, phần này sẽ lấy sản phẩm thật qua API." href="/san-pham" cta="Xem tất cả sản phẩm" />
          <div className="grid four">
            {products.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <SectionHeading title="Nên chọn sàn gỗ hay sàn nhựa cho công trình của bạn?" />
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>Sàn gỗ công nghiệp</th><th>Sàn nhựa SPC</th></tr></thead>
              <tbody>
                <tr><td>Cảm giác sử dụng</td><td>Ấm chân, cảm giác tự nhiên hơn</td><td>Ổn định, phù hợp nhiều không gian</td></tr>
                <tr><td>Khả năng chịu ẩm</td><td>Phụ thuộc dòng sản phẩm và điều kiện sử dụng</td><td>Tốt hơn ở khu vực dễ ẩm</td></tr>
                <tr><td>Thẩm mỹ</td><td>Vân gỗ sang, phù hợp nhà ở</td><td>Màu sắc đa dạng, hiện đại</td></tr>
                <tr><td>Chi phí</td><td>Từ trung cấp đến cao cấp</td><td>Dễ tối ưu ngân sách</td></tr>
                <tr><td>Không gian phù hợp</td><td>Phòng khách, phòng ngủ, căn hộ</td><td>Khu vực dễ ẩm, văn phòng, showroom</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <SectionHeading title="Vì sao chọn Sàn Gỗ Open?" />
          <div className="grid five" />
          <div className="grid five" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))" }}>
            {why.map((item) => <div className="card" key={item}><div className="card-icon">★</div><h3>{item}</h3></div>)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container grid two" style={{ alignItems: "start" }}>
          <div>
            <SectionHeading title="Quy trình tư vấn – thi công – bàn giao" desc="Một quy trình rõ ràng giúp hạn chế phát sinh và giúp khách hàng hiểu từng bước trước khi thi công." />
            <div className="timeline">
              {["Tiếp nhận nhu cầu", "Tư vấn mẫu sàn", "Khảo sát mặt bằng", "Báo giá vật tư, phụ kiện, nhân công", "Thi công và nghiệm thu", "Bàn giao, hướng dẫn sử dụng, bảo hành"].map((step) => <div className="timeline-item" key={step}><div className="timeline-card"><strong>{step}</strong></div></div>)}
            </div>
          </div>
          <div>
            <SectionHeading title="Ước tính chi phí sàn theo diện tích công trình" desc="Bảng tính dự toán động cho khách hàng có nhu cầu mua cao." />
            <CostEstimator />
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <SectionHeading title="Dự án đã thi công" desc="Khi có dữ liệu thật, mỗi dự án sẽ trở thành case study tăng niềm tin và hỗ trợ SEO theo khu vực/dòng sản phẩm." href="/du-an" cta="Xem dự án" />
          <div className="grid three">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <SectionHeading title="Khu vực phục vụ" desc="Sàn Gỗ Open hỗ trợ tư vấn và thi công tại các khu vực trọng điểm." />
          <div className="grid four">
            {["Hà Nội", "Bắc Giang", "Quảng Ninh", "Hải Dương"].map((city) => <div className="card" key={city}><h3>{city}</h3><p>Địa chỉ chi nhánh cần bổ sung dữ liệu thật.</p><div className="btn-row" style={{ marginTop: 14 }}><a className="btn dark" href="tel:0978191789">Gọi tư vấn</a><Link className="btn light-ghost" href="/lien-he">Chỉ đường</Link></div></div>)}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <SectionHeading title="Cẩm nang sàn gỗ" desc="Trung tâm nội dung tư vấn giúp khách hàng hiểu đúng về vật liệu, thi công, báo giá và bảo hành." href="/tin-tuc" cta="Xem cẩm nang" />
          <div className="grid four">
            {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <SectionHeading title="Câu hỏi thường gặp" />
          <FAQ items={faqs} />
        </div>
      </section>

      <CTASection title="Cần báo giá sàn gỗ hoặc sàn nhựa cho công trình của bạn?" desc="Gửi diện tích, khu vực thi công và loại sàn quan tâm để nhận tư vấn dòng sàn phù hợp." />
    </main>
  );
}
