"use client";

import { useMemo, useState } from "react";
import { floorTypes } from "@/data/products";

export default function CostEstimator() {
  const [type, setType] = useState(floorTypes[0].name);
  const [area, setArea] = useState(60);
  const [underlay, setUnderlay] = useState(18000);

  const floor = floorTypes.find((item) => item.name === type) || floorTypes[0];
  const estimate = useMemo(() => {
    const material = floor.price * area;
    const waste = material * 0.05;
    const accessory = 45000 * area;
    const labor = 55000 * area;
    const underlayCost = underlay * area;
    const total = material + waste + accessory + labor + underlayCost;
    return { material, waste, accessory, labor, underlayCost, total };
  }, [floor.price, area, underlay]);

  const money = (n: number) => `${Math.round(n).toLocaleString("vi-VN")}đ`;

  return (
    <div className="estimator">
      <div className="form-card">
        <h3 style={{ marginBottom: 16 }}>Nhập thông tin dự toán</h3>
        <div className="form-field" style={{ marginBottom: 14 }}>
          <label>Loại sàn</label>
          <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
            {floorTypes.map((item) => <option key={item.name}>{item.name}</option>)}
          </select>
        </div>
        <div className="form-field" style={{ marginBottom: 14 }}>
          <label>Diện tích: {area}m²</label>
          <input className="range" type="range" min="10" max="250" value={area} onChange={(e) => setArea(Number(e.target.value))} />
        </div>
        <div className="form-field">
          <label>Lớp lót</label>
          <select className="select" value={underlay} onChange={(e) => setUnderlay(Number(e.target.value))}>
            <option value={12000}>Lớp lót cơ bản</option>
            <option value={18000}>Lớp lót tiêu chuẩn</option>
            <option value={28000}>Lớp lót cao cấp</option>
          </select>
        </div>
      </div>
      <div className="form-card">
        <h3 style={{ marginBottom: 16 }}>Bóc tách chi phí tham khảo</h3>
        <div className="estimate-line"><span>Vật tư sàn</span><strong>{money(estimate.material)}</strong></div>
        <div className="estimate-line"><span>Hao hụt dự kiến 5%</span><strong>{money(estimate.waste)}</strong></div>
        <div className="estimate-line"><span>Phụ kiện len/nẹp</span><strong>{money(estimate.accessory)}</strong></div>
        <div className="estimate-line"><span>Lớp lót</span><strong>{money(estimate.underlayCost)}</strong></div>
        <div className="estimate-line"><span>Nhân công</span><strong>{money(estimate.labor)}</strong></div>
        <div style={{ marginTop: 18 }}>
          <div className="text-muted">Tổng dự toán tham khảo</div>
          <div className="total">{money(estimate.total)}</div>
          <p className="text-muted" style={{ marginTop: 10 }}>Dự toán chỉ mang tính tham khảo. Báo giá chính xác phụ thuộc mặt bằng, phụ kiện, khu vực thi công và dòng sản phẩm thực tế.</p>
        </div>
      </div>
    </div>
  );
}
