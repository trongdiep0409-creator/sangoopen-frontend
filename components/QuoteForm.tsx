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
      <p className="eyebrow small">Kết nối tư vấn</p>
      <h3>{title}</h3>
      <p className="form-intro">Gửi thông tin công trình để đội ngũ Sàn Gỗ Open tư vấn mẫu, bóc tách vật tư và dự toán phù hợp.</p>

      <div className="form-grid">
        <div className="form-field">
          <label>Họ tên</label>
          <input className="input" placeholder="Nhập họ tên của bạn" required />
        </div>
        <div className="form-field">
          <label>Số điện thoại</label>
          <input className="input" placeholder="Nhập số liên hệ" required />
        </div>
        <div className="form-field">
          <label>Khu vực</label>
          <select className="select" defaultValue="">
            <option value="" disabled>Chọn khu vực thi công</option>
            <option>Hà Nội</option>
            <option>Bắc Giang</option>
            <option>Quảng Ninh</option>
            <option>Hải Dương</option>
            <option>Khu vực khác</option>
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
            <option>Biệt thự / nhà phố</option>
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
          <textarea className="textarea" placeholder="Mô tả nhu cầu, ngân sách, màu sàn mong muốn hoặc tình trạng mặt bằng..." />
        </div>
      </div>

      <button className="btn primary full" style={{ marginTop: 14 }}>Gửi yêu cầu tư vấn</button>
      {sent && <div className="success">Đã ghi nhận yêu cầu. Khi nối backend, form này có thể gửi về WordPress, CRM hoặc email.</div>}
    </form>
  );
}
