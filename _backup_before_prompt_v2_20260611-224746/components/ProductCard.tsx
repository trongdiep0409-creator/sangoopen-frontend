import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card reveal-card">
      <Link href={`/san-pham/${product.slug}`} className="product-visual" aria-label={`Xem chi tiết ${product.name}`}>
        <span
          className="floor-swatch"
          style={{
            background: `linear-gradient(135deg, ${product.colors.a}, ${product.colors.b})`,
          }}
        />
        <span className="product-code">Mã: {product.code}</span>
        <span className="product-thickness">{product.thickness}</span>
      </Link>
      <div className="product-content">
        <p className="product-category">{product.category}</p>
        <h3><Link href={`/san-pham/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.short}</p>
        <div className="product-meta">
          <span>{product.origin}</span>
          <span>{product.warranty}</span>
        </div>
        <div className="product-bottom">
          <strong>{product.price.toLocaleString("vi-VN")}đ/m²</strong>
          <Link className="btn small dark" href={`/san-pham/${product.slug}`}>Chi tiết</Link>
        </div>
      </div>
    </article>
  );
}
