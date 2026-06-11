export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
  updated: string;
  readTime: string;
  quickAnswer: string;
  sections: { id: string; heading: string; body: string }[];
};

export const posts: Post[] = [
  {
    slug: "nen-chon-san-go-hay-san-nhua",
    title: "Nên chọn sàn gỗ hay sàn nhựa cho nhà ở?",
    category: "Tư vấn chọn sàn",
    excerpt: "So sánh nhanh cảm giác sử dụng, khả năng chịu ẩm, chi phí và không gian phù hợp giữa sàn gỗ và sàn nhựa SPC.",
    author: "Đội ngũ Sàn Gỗ Open",
    date: "2026-06-01",
    updated: "2026-06-11",
    readTime: "6 phút đọc",
    quickAnswer: "Nếu ưu tiên cảm giác ấm chân và thẩm mỹ vân gỗ tự nhiên, sàn gỗ là lựa chọn phù hợp. Nếu khu vực dễ ẩm, cần thi công nhanh và chi phí tối ưu, sàn nhựa SPC thường dễ triển khai hơn.",
    sections: [
      { id: "khai-niem", heading: "Sàn gỗ và sàn nhựa là gì?", body: "Sàn gỗ công nghiệp sử dụng cốt gỗ kết hợp lớp bề mặt trang trí vân gỗ, còn sàn nhựa SPC sử dụng vật liệu nhựa đá có khả năng ổn định tốt trong môi trường ẩm hơn." },
      { id: "so-sanh", heading: "So sánh theo nhu cầu sử dụng", body: "Với phòng khách, phòng ngủ và căn hộ, sàn gỗ tạo cảm giác ấm và sang hơn. Với khu vực dễ ẩm, văn phòng cần thi công nhanh hoặc công trình cần tối ưu ngân sách, sàn nhựa SPC là lựa chọn đáng cân nhắc." },
      { id: "sai-lam", heading: "Sai lầm thường gặp khi chọn sàn", body: "Sai lầm phổ biến là chỉ nhìn giá/m² mà bỏ qua phụ kiện, lớp lót, nhân công, mặt bằng và điều kiện sử dụng thực tế. Điều này dễ khiến tổng chi phí và độ bền không đúng kỳ vọng." },
      { id: "goi-y", heading: "Gợi ý lựa chọn", body: "Hãy xác định khu vực sử dụng, mức độ ẩm, phong cách nội thất, ngân sách và thời gian thi công. Nếu chưa chắc chắn, nên gửi ảnh mặt bằng để được tư vấn dòng sàn phù hợp." }
    ]
  },
  {
    slug: "san-8mm-va-12mm-khac-nhau-the-nao",
    title: "Sàn gỗ 8mm và 12mm khác nhau thế nào?",
    category: "Kỹ thuật sàn gỗ",
    excerpt: "Phân biệt sàn 8mm và 12mm theo cảm giác sử dụng, độ ổn định, chi phí và không gian phù hợp.",
    author: "Đội ngũ Sàn Gỗ Open",
    date: "2026-05-28",
    updated: "2026-06-10",
    readTime: "5 phút đọc",
    quickAnswer: "Sàn 8mm thường phù hợp phòng ngủ, căn hộ và công trình cần tối ưu chi phí. Sàn 12mm thường cho cảm giác chắc chân hơn và phù hợp khu vực sử dụng nhiều hơn.",
    sections: [
      { id: "khai-niem", heading: "Độ dày sàn gỗ là gì?", body: "Độ dày là thông số thể hiện chiều dày tấm sàn, thường gặp là 8mm và 12mm. Đây không phải yếu tố duy nhất quyết định chất lượng, nhưng ảnh hưởng đến cảm giác sử dụng." },
      { id: "khac-biet", heading: "Khác biệt khi sử dụng", body: "Sàn 12mm thường chắc chân hơn, phù hợp phòng khách hoặc khu vực đi lại nhiều. Sàn 8mm tối ưu chi phí và vẫn đáp ứng tốt nếu chọn đúng dòng sản phẩm." },
      { id: "chon-loai-nao", heading: "Nên chọn loại nào?", body: "Nếu công trình là nhà ở sử dụng lâu dài, ưu tiên 12mm. Nếu ngân sách cần tối ưu hoặc dùng cho phòng ngủ, 8mm là lựa chọn thực tế." }
    ]
  },
  {
    slug: "vi-sao-san-go-bi-phong-rop",
    title: "Vì sao sàn gỗ bị phồng rộp và cách hạn chế?",
    category: "Thi công và bảo hành",
    excerpt: "Các nguyên nhân phổ biến khiến sàn gỗ phồng rộp, hở mép hoặc kêu cót két sau một thời gian sử dụng.",
    author: "Đội ngũ Sàn Gỗ Open",
    date: "2026-05-18",
    updated: "2026-06-09",
    readTime: "7 phút đọc",
    quickAnswer: "Sàn gỗ có thể phồng rộp do nền ẩm, ngập nước kéo dài, thi công thiếu khe giãn nở, dùng sai phụ kiện hoặc vệ sinh không đúng cách.",
    sections: [
      { id: "nguyen-nhan", heading: "Nguyên nhân thường gặp", body: "Các nguyên nhân gồm nền chưa khô, độ ẩm cao, nước thấm lâu, thiếu khe hở kỹ thuật hoặc tấm sàn không phù hợp khu vực sử dụng." },
      { id: "kiem-tra", heading: "Checklist kiểm tra trước thi công", body: "Cần kiểm tra độ phẳng, độ ẩm nền, khu vực cửa ra vào, hướng nắng, vị trí dễ thấm nước và nhu cầu sử dụng thực tế." },
      { id: "giai-phap", heading: "Giải pháp hạn chế", body: "Chọn đúng loại sàn, xử lý mặt bằng, dùng lớp lót phù hợp, thi công đúng kỹ thuật và hướng dẫn khách cách vệ sinh sau bàn giao." }
    ]
  },
  {
    slug: "thi-cong-san-go-bao-nhieu-tien-m2",
    title: "Thi công sàn gỗ bao nhiêu tiền/m²?",
    category: "Báo giá và kinh nghiệm mua hàng",
    excerpt: "Cách hiểu giá vật tư, phụ kiện, lớp lót, nhân công và các hạng mục có thể phát sinh khi thi công sàn.",
    author: "Đội ngũ Sàn Gỗ Open",
    date: "2026-05-12",
    updated: "2026-06-08",
    readTime: "6 phút đọc",
    quickAnswer: "Giá thi công sàn gỗ phụ thuộc vào loại sàn, diện tích, phụ kiện, lớp lót, nhân công, vận chuyển và điều kiện mặt bằng thực tế.",
    sections: [
      { id: "gia-gom-gi", heading: "Báo giá sàn thường gồm những gì?", body: "Một báo giá đầy đủ thường có vật tư sàn, lớp lót, len/nẹp, nhân công, vận chuyển và các hạng mục phát sinh nếu có." },
      { id: "yeu-to", heading: "Yếu tố ảnh hưởng đến giá", body: "Giá thay đổi theo thương hiệu, độ dày, xuất xứ, diện tích, khu vực thi công, phụ kiện và yêu cầu hoàn thiện." },
      { id: "nhan-bao-gia", heading: "Cách nhận báo giá chính xác", body: "Khách hàng nên gửi diện tích, ảnh mặt bằng, khu vực thi công và loại sàn quan tâm để nhận dự toán gần thực tế hơn." }
    ]
  }
];
