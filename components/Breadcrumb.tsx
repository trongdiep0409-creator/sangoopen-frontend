import Link from "next/link";

export default function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div className="breadcrumb">
      <div className="container">
        {items.map((item, index) => (
          <span key={item.label}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
            {index < items.length - 1 ? " > " : ""}
          </span>
        ))}
      </div>
    </div>
  );
}
