"use client";
import { useMemo, useState } from "react";
const floorOptions = [
  { name: "Sàn Gỗ Công Nghiệp", price: 285000 },
  { name: "Sàn Gỗ Xương Cá", price: 450000 },
  { name: "Sàn Nhập Khẩu Thổ Nhĩ Kỳ", price: 520000 },
  { name: "Sàn Nhựa SPC hèm khóa", price: 240000 }
];
const money = (value: number) => `${Math.round(value).toLocaleString("vi-VN")}đ`;
export default function PremiumHomeForms() {
  const [floorName, setFloorName] = useState(floorOptions[0].name);
  const [area, setArea] = useState(65);
  const [underlay, setUnderlay] = useState(20000);
  const [accessory, setAccessory] = useState(true);
  const floor = floorOptions.find((item) => item.name === floorName) || floorOptions[0];
  const estimate = useMemo(() => {
    const material = floor.price * area;
    const waste = material * 0.05;
    const underlayCost = underlay * area;
    const accessoryCost = accessory ? Math.round(area * 0.8) * 35000 : 0;
    const labor = area * 30000;
    const total = material + waste + underlayCost + accessoryCost + labor;
    return {
      material,
      waste,
      underlayCost,
      accessoryCost,
      labor,
      total,
      edgeLength: Math.round(area * 0.8),
      wasteArea: Math.round(area * 0.05 * 10) / 10
    };
  }, [floor.price, area, underlay, accessory]);
  return (
    <div className="premium-home-forms" id="bao-gia-nhanh">
      <div className="premium-estimator-grid">
        <div className="premium-estimator-card premium-light-card">
          <div className="premium-card-title">
            <span className="premium-icon">▰</span>
            <h3>Tham số công trình</h3>
          </div>
          <div className="premium-field-block">
            <label>1. Chọn dòng sản phẩm sàn:</label>
            <div className="premium-option-grid">
              {floorOptions.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`premium-option ${floorName === item.name ? "active" : ""}`}
                  onClick={() => setFloorName(item.name)}
                >
                  <strong>{item.name}</strong>
                  <span>{item.price.toLocaleString("vi-VN")}đ/m²</span>
                </button>
              ))}
            </div>
          </div>
          <div className="premium-field-block">
            <div className="premium-between">
              <label>2. Diện tích lót sàn thực tế (m²):</label>
              <strong className="premium-area">{area} <small>m²</small></strong>
            </div>
            <input
              className="premium-range"
              type="range"
              min="10"
              max="250"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
            />
            <div className="premium-range-labels">
              <span>10 m²</span>
              <span>Chung cư vừa</span>
              <span>Nhà phố lớn</span>
              <span>250 m²</span>
            </div>
          </div>
          <div className="premium-field-block">
            <label>3. Lớp lót chống ẩm dưới hèm:</label>
            <select value={underlay} onChange={(e) => setUnderlay(Number(e.target.value))}>
              <option value={12000}>PE Nilon 2mm - tiết kiệm</option>
              <option value={20000}>Lót cao su non nguyên sinh 2mm chống rung</option>
              <option value={35000}>Lót cao cấp chống ẩm, giảm ồn tốt</option>
            </select>
          </div>
          <button
            type="button"
            className={`premium-check ${accessory ? "checked" : ""}`}
            onClick={() => setAccessory(!accessory)}
          >
            <span>{accessory ? "✓" : ""}</span>
            <div>
              <strong>4. Tính kèm phụ kiện phào / nẹp chân tường:</strong>
              <small>Lót tính nẹp bao sàn gỗ dựa trên mép tường gạch</small>
            </div>
          </button>
          <div className="premium-note">
            <strong>Ghi chú dự phòng:</strong> Đơn giá bóc tách được tính tự động theo giá vật liệu niêm yết hiện thời. Báo giá chính xác phụ thuộc vào mặt bằng, chân cửa, hao hụt cắt xén và phụ kiện thực tế.
          </div>
        </div>
        <div className="premium-estimator-card premium-dark-bill">
          <div className="premium-bill-head">
            <span>▦</span>
            <h3>Chi tiết kiểm toán dự toán</h3>
          </div>
          <div className="premium-bill-row">
            <span>Vật tư sàn ({floor.name}):</span>
            <strong>{area} m² × {floor.price.toLocaleString("vi-VN")}đ</strong>
          </div>
          <div className="premium-bill-row">
            <span>Khấu hao cắt đạt xiên phế phẩm:</span>
            <strong>~+{estimate.wasteArea} m² ({money(estimate.waste)})</strong>
          </div>
          <div className="premium-bill-row strong">
            <span>Tổng chi vật tư gỗ lót thực tế:</span>
            <strong>{money(estimate.material + estimate.waste)}</strong>
          </div>
          <div className="premium-divider" />
          <div className="premium-bill-row">
            <span>Lớp đệm xốp ẩm:</span>
            <strong>{money(estimate.underlayCost)}</strong>
          </div>
          <div className="premium-bill-row">
            <span>Cách nẹp chân cửa/phào tường:</span>
            <strong>~{estimate.edgeLength} mét dài ({money(estimate.accessoryCost)})</strong>
          </div>
          <div className="premium-bill-row">
            <span>Công kênh thợ đóng mộng ghép:</span>
            <strong>{area} m² × 30.000đ ({money(estimate.labor)})</strong>
          </div>
          <div className="premium-total-box">
            <span>Tổng chi phí hoàn thiện ước tính sơ bộ</span>
            <strong>{money(estimate.total)}</strong>
            <small>Đã bao gồm vật tư mộng khớp, lót chống xước và nhân lực</small>
          </div>
          <a className="premium-gold-button" href="/bao-gia">
            Gửi thiết kế bóc tách & nhận báo giá chính thức →
          </a>
          <p className="premium-bill-note">
            * Dự toán mang tính chất ước lượng ban đầu. Open sẽ liên hệ gửi báo giá chi tiết theo diện tích cụ thể.
          </p>
        </div>
      </div>
      <div className="premium-quote-band">
        <div className="premium-quote-inner">
          <div className="premium-quote-copy">
            <span className="premium-pill">Nhận báo giá độc quyền</span>
            <h2>Cần báo giá sàn gỗ hoặc sàn nhựa cho công trình của bạn?</h2>
            <p>
              Chỉ mất chưa đầy 30 giây điền thông số. Chuyên viên thẩm định Sàn Gỗ Open sẽ trực tiếp chuẩn hóa diện tích, mẫu sàn và phụ kiện để gửi báo giá m² chính xác.
            </p>
            <div className="premium-benefit">
              <strong>Báo giá chiết khấu % thầu thợ cực tốt</strong>
              <span>Hỗ trợ cung cấp catalog, mẫu thanh kẹp và mẫu thực tế miễn phí.</span>
            </div>
            <div className="premium-benefit">
              <strong>Xử lý mặt phẳng nền xi măng nứt bập bẹ</strong>
              <span>Được quyền kỹ thuật Open đo lường góc, cốt phẳng chống kênh lệch.</span>
            </div>
          </div>
          <form className="premium-quote-form" onSubmit={(e) => e.preventDefault()}>
            <h3><span></span> Phiếu Đăng Ký Kiểm Toán Khảo Sát m²</h3>
            <div className="premium-form-grid">
              <label>
                Họ và tên khách hàng *
                <input placeholder="Ví dụ: Nguyễn Văn A" />
              </label>
              <label>
                Số điện thoại nhận Zalo mẫu *
                <input placeholder="Ví dụ: 0978191789" />
              </label>
              <label>
                Khu vực thi công
                <select>
                  <option>Hà Nội</option>
                  <option>Bắc Giang</option>
                  <option>Quảng Ninh</option>
                  <option>Hải Dương</option>
                </select>
              </label>
              <label>
                Diện tích lót (m²)
                <input defaultValue={area} />
              </label>
              <label>
                Dòng sàn dự định
                <select defaultValue={floorName}>
                  {floorOptions.map((item) => (
                    <option key={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="premium-project-type">
              <button type="button" className="active">Căn hộ chung cư</button>
              <button type="button">Nhà phố / Biệt thự</button>
              <button type="button">Showroom / Cửa hàng</button>
            </div>
            <label className="premium-message">
              Nội dung nhắn gửi thêm
              <textarea placeholder="Ví dụ: Cần mang kẹp mẫu hạt sồi sáng, khảo sát đo độ ẩm nền..." />
            </label>
            <button className="premium-main-submit" type="submit">
              Nhận báo giá theo m² chính xác ngay →
            </button>
            <p className="premium-safe">
              * Thông tin của bạn được bảo mật tuyệt đối 100% theo điều khoản bảo vệ khách hàng của Sàn Gỗ Open.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}