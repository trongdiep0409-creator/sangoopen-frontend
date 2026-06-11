"use client";

import { useState } from "react";

const samples = [
  { name: "Robina nâu ấm", spec: "12mm · nhà ở", price: "Từ 395.000đ/m²", a: "#7B4F2D", b: "#B47A42" },
  { name: "SPC trung tính", spec: "4–6mm · khu vực dễ ẩm", price: "Từ 265.000đ/m²", a: "#8A7A65", b: "#C7B59B" },
  { name: "Xương cá gold", spec: "8mm · không gian cao cấp", price: "Từ 455.000đ/m²", a: "#6E4424", b: "#D8AE59" },
  { name: "Otis sồi sáng", spec: "8mm · tối ưu chi phí", price: "Từ 285.000đ/m²", a: "#B99767", b: "#E2C99B" }
];

export default function VirtualRoomSimulator() {
  const [active, setActive] = useState(0);
  const item = samples[active];

  return (
    <div className="simulator">
      <div className="sim-room" style={{ "--floor-a": item.a, "--floor-b": item.b } as React.CSSProperties}>
        <div style={{ position: "absolute", left: 24, bottom: 24, right: 24, padding: 18, borderRadius: 20, background: "rgba(11,11,12,.62)", color: "#fff", border: "1px solid rgba(255,255,255,.14)" }}>
          <strong>{item.name}</strong>
          <p>{item.spec} · {item.price}</p>
        </div>
      </div>
      <div>
        <div className="eyebrow">Virtual Room Simulator</div>
        <h3>Nhấp chọn mẫu sàn và xem phối cảnh thực tế</h3>
        <p className="text-soft" style={{ marginTop: 10, marginBottom: 18 }}>Demo tương tác bằng dữ liệu mẫu. Khi có ảnh thật, phần này có thể thay bằng phối cảnh hoặc ảnh công trình thực tế.</p>
        <div className="swatch-list">
          {samples.map((sample, index) => (
            <button key={sample.name} className={`swatch-btn ${index === active ? "active" : ""}`} onClick={() => setActive(index)}>
              <span className="swatch" style={{ "--a": sample.a, "--b": sample.b } as React.CSSProperties} />
              <span>
                <strong>{sample.name}</strong><br />
                <span className="text-soft">{sample.spec} · {sample.price}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
