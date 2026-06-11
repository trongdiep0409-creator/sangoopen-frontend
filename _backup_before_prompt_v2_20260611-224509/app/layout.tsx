import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/ui";
export const metadata:Metadata={title:"Sàn Gỗ Open – Sàn Gỗ, Sàn Nhựa Chính Hãng & Thi Công Trọn Gói",description:"Sàn Gỗ Open cung cấp và thi công sàn gỗ công nghiệp, sàn nhựa SPC, sàn xương cá, sàn nhập khẩu."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body><Header/><main>{children}</main><Footer/><a className="float" href="/lien-he">□</a></body></html>}
