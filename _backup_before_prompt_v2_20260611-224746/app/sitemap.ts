import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

const base = "https://sangoopen.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "gioi-thieu", "san-pham", "tin-tuc", "lien-he", "bao-gia", "thi-cong-san-go", "du-an", "gio-hang", "chinh-sach-bao-hanh", "hop-tac-dai-ly-nha-thau", "chinh-sach-bao-mat-dieu-khoan"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}/${route}`, lastModified: new Date() })),
    ...products.map((p) => ({ url: `${base}/san-pham/${p.slug}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${base}/tin-tuc/${p.slug}`, lastModified: new Date(p.updated) })),
    ...projects.map((p) => ({ url: `${base}/du-an/${p.slug}`, lastModified: new Date() }))
  ];
}
