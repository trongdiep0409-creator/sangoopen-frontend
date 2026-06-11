"use client";

import { FormEvent, useState } from "react";

export default function QuoteForm({ title = "Nhận báo giá theo m²" }: { title?: string }) {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h3 style={{ marginBottom: 16 }}>{title}</h3>
      <div className="form-grid">
        <div className="form-field">
          <label>Họ tên</label>
          <input className="input" placeholder="Nhập họ tên" required />
        </div>
        <div className="form-field">
          <label>Số điện thoại</label>
          <input className="input" placeholder="0978..." required />
        </div>
        <div className="form-field">
          <label>Khu vực</label>
          <select className="select" defaultValue="">
            <option value="" disabled>Chọn khu vực</option>
            <option>Hà Nội</option>
            <option>Bắc Giang</option>
            <option>Quảng Ninh</option>
            <option>Hải Dương</option>
          </select>
        </div>
        <div className="form-field">
          <label>Diện tích dự kiến</label>
          <input className="input" placeholder="Ví dụ: 60m²" />
        </div>
        <div className="form-field">
          <label>Loại công trình</label>
          <select className="select" defaultValue="">
            <option value="" disabled>Chọn loại công trình</option>
            <option>Chung cư / nhà ở</option>
            <option>Showroom / văn phòng</option>
            <option>Đại lý / nhà thầu</option>
            <option>Công trình khác</option>
          </select>
        </div>
        <div className="form-field">
          <label>Loại sàn quan tâm</label>
          <select className="select" defaultValue="">
            <option value="" disabled>Chọn loại sàn</option>
            <option>Sàn gỗ công nghiệp</option>
            <option>Sàn nhựa SPC</option>
            <option>Sàn xương cá</option>
            <option>Chưa biết, cần tư vấn</option>
          </select>
        </div>
        <div className="form-field form-span">
          <label>Lời nhắn</label>
          <textarea className="textarea" placeholder="Gửi thêm ảnh mặt bằng, nhu cầu, ngân sách hoặc mẫu màu mong muốn..." />
        </div>
      </div>
      <button className="btn primary full" style={{ marginTop: 14 }}>Nhận báo giá theo m²</button>
      {sent && <div className="success">Đã lưu yêu cầu demo. Khi nối Backend, form này sẽ gửi về WordPress/CRM/email.</div>}
    </form>
  );
}
