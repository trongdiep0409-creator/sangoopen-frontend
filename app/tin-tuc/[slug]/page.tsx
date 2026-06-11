import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import QuoteForm from "@/components/QuoteForm";
import BlogCard from "@/components/BlogCard";
import FAQ from "@/components/FAQ";
import { posts } from "@/data/posts";
import { products } from "@/data/products";

export async function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title || "Chi tiết bài viết", description: post?.excerpt };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug) || posts[0];
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <Breadcrumb items={[{label:"Trang chủ",href:"/"},{label:"Cẩm nang",href:"/tin-tuc"},{label:post.category,href:"/tin-tuc"},{label:post.title}]} />
      <section className="section cream" style={{ paddingTop: 24 }}><div className="container"><div className="tag">{post.category}</div><h1 style={{ color: "#111", maxWidth: 920, marginTop: 14 }}>{post.title}</h1><p className="text-muted" style={{ maxWidth: 760, marginTop: 16, fontSize: 18 }}>{post.excerpt}</p><div className="text-muted" style={{ marginTop: 14 }}>Tác giả: {post.author} · Ngày đăng: {post.date} · Cập nhật: {post.updated} · {post.readTime}</div><div className="hero-mini-card" style={{ marginTop: 28, minHeight: 340 }} /></div></section>
      <section className="section white"><div className="container article-layout"><aside className="toc"><strong>Mục lục</strong>{post.sections.map((sec)=><a key={sec.id} href={`#${sec.id}`}>{sec.heading}</a>)}</aside><article className="article-content"><div className="quick-answer"><strong>Trả lời nhanh</strong><p>{post.quickAnswer}</p></div>{post.sections.map((sec)=><section id={sec.id} key={sec.id}><h2>{sec.heading}</h2><p>{sec.body}</p></section>)}<div className="quick-answer" style={{ marginTop: 28 }}><strong>Bạn đang phân vân không biết chọn loại sàn nào?</strong><p>Gửi ảnh mặt bằng và diện tích dự kiến để được tư vấn mẫu sàn phù hợp.</p><Link href="/lien-he" className="btn primary" style={{ marginTop: 14 }}>Nhận tư vấn chọn sàn</Link></div><h2>FAQ</h2><FAQ items={[{q:"Có nên chọn sàn theo giá rẻ nhất không?",a:"Không nên. Cần so sánh cả vật tư, phụ kiện, nhân công, điều kiện mặt bằng và bảo hành."},{q:"Có cần khảo sát trước không?",a:"Nên khảo sát hoặc gửi ảnh mặt bằng để báo giá sát thực tế."}]} /><h2>Kết luận</h2><p>Chọn đúng loại sàn cần dựa trên nhu cầu sử dụng thực tế, không gian, ngân sách và điều kiện thi công. Nếu chưa chắc chắn, hãy nhờ tư vấn theo mặt bằng cụ thể.</p></article><aside className="sidebar-box"><QuoteForm title="Nhận tư vấn miễn phí" /><div style={{ marginTop: 18 }}><strong>Sản phẩm liên quan</strong>{products.slice(0,3).map((p)=><Link key={p.slug} href={`/san-pham/${p.slug}`} style={{ display:"block", padding:"10px 0", color:"#6B7280" }}>{p.name}</Link>)}</div></aside></div></section>
      <section className="section cream"><div className="container"><h2>Bài viết liên quan</h2><div className="grid three" style={{ marginTop: 24 }}>{related.map((item)=><BlogCard key={item.slug} post={item} />)}</div></div></section>
    </main>
  );
}
