import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";

export const metadata: Metadata = {
  title: {
    default: "Sàn Gỗ Open | Sàn gỗ, sàn nhựa và thi công trọn gói",
    template: "%s | Sàn Gỗ Open"
  },
  description: "Sàn Gỗ Open cung cấp và thi công sàn gỗ công nghiệp, sàn nhựa SPC, sàn xương cá, sàn nhập khẩu và phụ kiện hoàn thiện.",
  metadataBase: new URL("https://sangoopen.vn"),
  openGraph: {
    title: "Sàn Gỗ Open",
    description: "Sàn gỗ & sàn nhựa chính hãng cho nhà ở, showroom và công trình.",
    url: "https://sangoopen.vn",
    siteName: "Sàn Gỗ Open",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Header />
        {children}
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
