import Link from "next/link";
import { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card product-card">
      <div className="product-visual" style={{ background: `repeating-linear-gradient(108deg, ${product.colors.a} 0 28px, ${product.colors.b} 28px 56px, #D8AE59 56px 84px)` }} />
      <div className="product-card-body">
        <div className="product-meta">
          <span className="tag">{product.category}</span>
          <span className="tag">{product.thickness}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.short}</p>
        <div className="text-muted">Mã: {product.code} · {product.origin}</div>
        <div className="price">Từ {product.price.toLocaleString("vi-VN")}đ/m²</div>
        <div className="product-actions">
          <Link className="btn dark" href={`/san-pham/${product.slug}`}>Xem chi tiết</Link>
          <Link className="btn primary" href={`/bao-gia?san-pham=${product.slug}`}>Nhận báo giá</Link>
        </div>
      </div>
    </article>
  );
}
