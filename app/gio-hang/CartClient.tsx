"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import QuoteForm from "@/components/QuoteForm";
import { products } from "@/data/products";

export default function CartClient() {
  const [items, setItems] = useState(products.slice(0, 2).map((p) => ({ ...p, qty: 1, area: 30 })));
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.area * item.qty, 0), [items]);
  return (
    <main>
      <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">Giỏ hàng</div><h1>Giỏ hàng báo giá sàn gỗ và sàn nhựa</h1><p className="lead" style={{ marginTop: 18 }}>Giai đoạn đầu, giỏ hàng dùng để khách chọn sản phẩm, nhập diện tích và gửi yêu cầu báo giá. Khi nối WooCommerce, đơn hàng có thể gửi về Backend.</p><div className="btn-row" style={{ marginTop: 26 }}><Link className="btn primary" href="/san-pham">Chọn thêm sản phẩm</Link><Link className="btn ghost" href="/bao-gia">Tính chi phí</Link></div></div><div className="hero-mini-card" /></div></section>
      <section className="section cream"><div className="container grid two" style={{ alignItems: "start" }}><div className="form-card"><h2>Danh sách sản phẩm</h2>{items.map((item, index)=><div className="estimate-line" key={item.slug}><div><strong>{item.name}</strong><br/><span className="text-muted">{item.code} · {item.thickness}</span><div style={{ marginTop: 10 }}><label>Diện tích m²: </label><input className="input" style={{ width: 110 }} type="number" value={item.area} onChange={(e)=>setItems(items.map((it,i)=>i===index?{...it, area:Number(e.target.value)}:it))} /></div></div><div style={{ textAlign: "right" }}><strong>{(item.price*item.area*item.qty).toLocaleString("vi-VN")}đ</strong><br/><button className="btn light-ghost" style={{ marginTop: 8 }} onClick={()=>setItems(items.filter((_,i)=>i!==index))}>Xóa</button></div></div>)}<div style={{ marginTop: 20 }}><div className="text-muted">Tổng dự toán vật tư tham khảo</div><div className="total">{total.toLocaleString("vi-VN")}đ</div><p className="text-muted">Chưa bao gồm toàn bộ phụ kiện/nhân công nếu chưa bóc tách.</p></div></div><QuoteForm title="Gửi yêu cầu từ giỏ hàng" /></div></section>
    </main>
  );
}
