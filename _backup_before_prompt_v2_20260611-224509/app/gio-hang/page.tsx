import type { Metadata } from "next";
import CartClient from "./CartClient";

export const metadata: Metadata = { title: "Giỏ hàng báo giá", description: "Giỏ hàng tạm để khách chọn sản phẩm, nhập diện tích và gửi yêu cầu báo giá." };

export default function CartPage() { return <CartClient />; }
