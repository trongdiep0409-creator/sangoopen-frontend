import Link from "next/link";
import { Post } from "@/data/posts";

export default function BlogCard({ post }: { post: Post }) {
  return (
    <article className="card blog-card">
      <div className="blog-thumb" />
      <div className="blog-body">
        <div className="tag">{post.category}</div>
        <h3 style={{ marginTop: 14, marginBottom: 10 }}>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="text-muted" style={{ marginTop: 14 }}>{post.updated} · {post.readTime}</div>
        <Link href={`/tin-tuc/${post.slug}`} className="btn light-ghost" style={{ marginTop: 18 }}>Đọc tiếp</Link>
      </div>
    </article>
  );
}
