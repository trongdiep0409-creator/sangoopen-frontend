export type Project = {
  slug: string;
  title: string;
  area: string;
  location: string;
  type: string;
  floor: string;
  duration: string;
  scope: string;
  challenge: string;
  solution: string;
};

export const projects: Project[] = [
  {
    slug: "can-ho-cao-cap-ha-noi",
    title: "Căn hộ cao cấp tại Hà Nội",
    area: "82m²",
    location: "Hà Nội",
    type: "Căn hộ",
    floor: "Sàn gỗ 12mm tông nâu ấm",
    duration: "2 ngày",
    scope: "Cung cấp vật tư, phụ kiện và thi công hoàn thiện",
    challenge: "Khách hàng cần tông sàn ấm, dễ phối nội thất và hạn chế phát sinh trong quá trình thi công.",
    solution: "Tư vấn dòng sàn 12mm, kiểm tra mặt bằng, bóc tách phụ kiện và thi công theo quy trình nghiệm thu rõ ràng."
  },
  {
    slug: "showroom-bac-giang",
    title: "Showroom nội thất Bắc Giang",
    area: "150m²",
    location: "Bắc Giang",
    type: "Showroom",
    floor: "Sàn nhựa SPC",
    duration: "3 ngày",
    scope: "Tư vấn vật liệu, cung cấp sàn và thi công",
    challenge: "Không gian cần thi công nhanh, bề mặt dễ vệ sinh và phù hợp lưu lượng đi lại cao.",
    solution: "Đề xuất sàn SPC, bố trí thi công theo khu vực để giảm ảnh hưởng vận hành showroom."
  },
  {
    slug: "nha-pho-quang-ninh",
    title: "Nhà phố tại Quảng Ninh",
    area: "96m²",
    location: "Quảng Ninh",
    type: "Nhà phố",
    floor: "Sàn gỗ xương cá",
    duration: "4 ngày",
    scope: "Thi công phòng khách và phòng ngủ",
    challenge: "Gia chủ muốn tạo điểm nhấn cao cấp ở phòng khách nhưng vẫn cân đối ngân sách.",
    solution: "Kết hợp sàn xương cá tại khu vực chính và dòng sàn đồng tông cho phòng ngủ."
  }
];
