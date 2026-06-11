export type Product = {
  slug: string;
  name: string;
  code: string;
  category: string;
  brand: string;
  origin: string;
  thickness: string;
  size: string;
  surface: string;
  warranty: string;
  status: string;
  price: number;
  short: string;
  description: string;
  applications: string[];
  tags: string[];
  specs: Record<string, string>;
  colors: { a: string; b: string };
};

export const products: Product[] = [
  {
    slug: "san-go-robina-12mm",
    name: "Sàn gỗ Robina 12mm",
    code: "RB-1201",
    category: "Sàn gỗ công nghiệp",
    brand: "Robina",
    origin: "Malaysia",
    thickness: "12mm",
    size: "196 x 1215mm",
    surface: "Vân gỗ tự nhiên",
    warranty: "Theo từng dòng sản phẩm",
    status: "Còn hàng",
    price: 395000,
    short: "Dòng sàn gỗ 12mm phù hợp nhà ở, căn hộ và không gian cần cảm giác chắc chân.",
    description: "Sàn gỗ Robina 12mm có tông nâu ấm, bề mặt vân gỗ dễ phối nội thất và phù hợp với nhiều phong cách hoàn thiện. Sản phẩm thích hợp cho phòng khách, phòng ngủ, căn hộ và nhà phố.",
    applications: ["Chung cư", "Nhà phố", "Phòng khách", "Phòng ngủ"],
    tags: ["12mm", "Vân gỗ đẹp", "Nhà ở"],
    specs: {
      "Tên sản phẩm": "Sàn gỗ Robina 12mm",
      "Mã sản phẩm": "RB-1201",
      "Dòng sản phẩm": "Sàn gỗ công nghiệp",
      "Thương hiệu": "Robina",
      "Xuất xứ": "Malaysia",
      "Kích thước": "196 x 1215mm",
      "Độ dày": "12mm",
      "Bề mặt": "Vân gỗ tự nhiên",
      "Hèm khóa": "Click lock",
      "Bảo hành": "Theo từng dòng sản phẩm"
    },
    colors: { a: "#7B4F2D", b: "#B47A42" }
  },
  {
    slug: "san-nhua-spc-open",
    name: "Sàn nhựa SPC Open",
    code: "SPC-502",
    category: "Sàn nhựa SPC",
    brand: "Open",
    origin: "Việt Nam / Nhập khẩu theo lô",
    thickness: "4mm – 6mm",
    size: "180 x 1220mm",
    surface: "Vân gỗ mờ",
    warranty: "Theo từng dòng sản phẩm",
    status: "Còn hàng",
    price: 265000,
    short: "Giải pháp sàn phù hợp khu vực dễ ẩm, thi công nhanh, chi phí tối ưu.",
    description: "Sàn nhựa SPC Open phù hợp nhà ở, văn phòng và không gian cần khả năng chịu ẩm tốt hơn. Tông màu trung tính giúp dễ phối với nội thất hiện đại.",
    applications: ["Khu vực dễ ẩm", "Văn phòng", "Showroom", "Nhà ở"],
    tags: ["SPC", "Chịu ẩm", "Thi công nhanh"],
    specs: {
      "Tên sản phẩm": "Sàn nhựa SPC Open",
      "Mã sản phẩm": "SPC-502",
      "Dòng sản phẩm": "Sàn nhựa SPC",
      "Thương hiệu": "Open",
      "Xuất xứ": "Theo lô hàng",
      "Kích thước": "180 x 1220mm",
      "Độ dày": "4mm – 6mm",
      "Bề mặt": "Vân gỗ mờ",
      "Hèm khóa": "Click lock",
      "Bảo hành": "Theo từng dòng sản phẩm"
    },
    colors: { a: "#8A7A65", b: "#C7B59B" }
  },
  {
    slug: "san-go-xuong-ca-monas",
    name: "Sàn gỗ xương cá Monas",
    code: "MN-HB08",
    category: "Sàn gỗ xương cá",
    brand: "Monas",
    origin: "Theo lô hàng",
    thickness: "8mm",
    size: "120 x 600mm",
    surface: "Vân xương cá cao cấp",
    warranty: "Theo từng dòng sản phẩm",
    status: "Còn hàng",
    price: 455000,
    short: "Dòng sàn xương cá dành cho không gian cao cấp, showroom, phòng khách và căn hộ sang trọng.",
    description: "Sàn gỗ xương cá Monas tạo hiệu ứng thị giác sang trọng, phù hợp các công trình cần điểm nhấn thẩm mỹ cao. Kiểu lát xương cá giúp không gian có chiều sâu và cảm giác cao cấp hơn.",
    applications: ["Căn hộ cao cấp", "Showroom", "Phòng khách", "Không gian boutique"],
    tags: ["Xương cá", "Cao cấp", "Thẩm mỹ"],
    specs: {
      "Tên sản phẩm": "Sàn gỗ xương cá Monas",
      "Mã sản phẩm": "MN-HB08",
      "Dòng sản phẩm": "Sàn gỗ xương cá",
      "Thương hiệu": "Monas",
      "Xuất xứ": "Theo lô hàng",
      "Kích thước": "120 x 600mm",
      "Độ dày": "8mm",
      "Bề mặt": "Vân xương cá",
      "Hèm khóa": "Click lock",
      "Bảo hành": "Theo từng dòng sản phẩm"
    },
    colors: { a: "#6E4424", b: "#D8AE59" }
  },
  {
    slug: "san-go-otis-8mm",
    name: "Sàn gỗ Otis 8mm",
    code: "OT-803",
    category: "Sàn gỗ công nghiệp",
    brand: "Otis",
    origin: "Theo lô hàng",
    thickness: "8mm",
    size: "196 x 1215mm",
    surface: "Vân sồi sáng",
    warranty: "Theo từng dòng sản phẩm",
    status: "Còn hàng",
    price: 285000,
    short: "Lựa chọn tối ưu cho nhà ở, phòng ngủ, căn hộ cho thuê hoặc công trình cần cân bằng chi phí.",
    description: "Sàn gỗ Otis 8mm có màu sáng, phù hợp không gian hiện đại và những công trình cần tối ưu ngân sách nhưng vẫn giữ cảm giác ấm áp của vật liệu gỗ.",
    applications: ["Phòng ngủ", "Căn hộ", "Nhà cho thuê", "Văn phòng nhỏ"],
    tags: ["8mm", "Tối ưu chi phí", "Màu sáng"],
    specs: {
      "Tên sản phẩm": "Sàn gỗ Otis 8mm",
      "Mã sản phẩm": "OT-803",
      "Dòng sản phẩm": "Sàn gỗ công nghiệp",
      "Thương hiệu": "Otis",
      "Xuất xứ": "Theo lô hàng",
      "Kích thước": "196 x 1215mm",
      "Độ dày": "8mm",
      "Bề mặt": "Vân sồi sáng",
      "Hèm khóa": "Click lock",
      "Bảo hành": "Theo từng dòng sản phẩm"
    },
    colors: { a: "#B99767", b: "#E2C99B" }
  }
];

export const categories = [
  { title: "Sàn gỗ công nghiệp", desc: "Đa dạng độ dày, màu sắc, phù hợp nhà ở và văn phòng." },
  { title: "Sàn gỗ nhập khẩu", desc: "Dòng sản phẩm cho công trình cần tiêu chuẩn cao hơn." },
  { title: "Sàn gỗ xương cá", desc: "Tăng cảm giác cao cấp cho phòng khách, showroom, căn hộ." },
  { title: "Sàn nhựa SPC", desc: "Phù hợp khu vực dễ ẩm, thi công nhanh, dễ bảo trì." },
  { title: "Sàn Open / Monas / Otis", desc: "Các dòng sản phẩm chủ lực theo nhiều phân khúc." },
  { title: "Phụ kiện & thi công", desc: "Len, nẹp, lớp lót, nhân công và hoàn thiện trọn gói." }
];

export const floorTypes = [
  { name: "Sàn gỗ công nghiệp", price: 320000 },
  { name: "Sàn nhựa SPC", price: 260000 },
  { name: "Sàn xương cá", price: 450000 },
  { name: "Sàn nhập khẩu", price: 520000 }
];
