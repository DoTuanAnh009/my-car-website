export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  specs: string;
  mileage: number;
  transmission: "Auto" | "Manual";
  fuel: "Electric" | "Gasoline" | "Hybrid";
  bodyType: "Sedan" | "SUV" | "Coupe" | "Hatchback" | "Spider";
  image: string;
  images: string[];
  hp: number;
  acceleration: string;
  topSpeed: string;
  range?: string;
  extColor: string;
  intColor: string;
  location: string;
  description: string;
  stockNo: string;
}

export const carsData: Car[] = [
  {
    id: "tesla-s",
    name: "Tesla Model S Long Range",
    brand: "Tesla",
    price: 89490,
    year: 2023,
    specs: "Plaid AWD VIP",
    mileage: 12400,
    transmission: "Auto",
    fuel: "Electric",
    bodyType: "Sedan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbH8mRBiPGsTlrt1GujYkfYij7o4GZrCwNoWxKoRTNJFt4nx9BQYHznL3sMsHP7IMnqn5dzLlG3B0oyQU4Y_Tesf5fv6vH4y_qblPYsSXTTv7OUzl6xr1zBgy4-8vi8xWYPTncb8WZIGR6WubS4iXan5NOr_wTWUaifYRg9UqFzEpoCfuuHookBM0zlRYjdnfz9uZgC6QFu2QSOtUcIhX8KQYj45ouRk1FVnsxeAyaWKMcMI5hOetflrQRbyFJRasDVwTwjBrTgUU",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbH8mRBiPGsTlrt1GujYkfYij7o4GZrCwNoWxKoRTNJFt4nx9BQYHznL3sMsHP7IMnqn5dzLlG3B0oyQU4Y_Tesf5fv6vH4y_qblPYsSXTTv7OUzl6xr1zBgy4-8vi8xWYPTncb8WZIGR6WubS4iXan5NOr_wTWUaifYRg9UqFzEpoCfuuHookBM0zlRYjdnfz9uZgC6QFu2QSOtUcIhX8KQYj45ouRk1FVnsxeAyaWKMcMI5hOetflrQRbyFJRasDVwTwjBrTgUU",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 1020,
    acceleration: "1.99 giây",
    topSpeed: "322 km/h",
    range: "637 km",
    extColor: "Xanh Đêm Midnight Blue",
    intColor: "Da Thuần Chay Trắng Kem",
    location: "Showroom Trung Tâm",
    description: "Chiếc Tesla Model S Plaid AWD 2023 siêu lướt sở hữu cấu hình 3 động cơ điện hiệu năng cao, mang lại khả năng tăng tốc ngang ngửa siêu xe mà vẫn giữ trọn sự êm ái xa xỉ. Xe trang bị sẵn gói tự lái hoàn toàn FSD cao cấp và mâm Arachnid 21-inch độc quyền. Cam kết lịch sử không đâm đụng, bảo dưỡng chính hãng.",
    stockNo: "CH-89421"
  },
  {
    id: "bmw-m5",
    name: "BMW M5 Competition",
    brand: "BMW",
    price: 105900,
    year: 2022,
    specs: "Bản Hiệu Năng Cao M",
    mileage: 8150,
    transmission: "Auto",
    fuel: "Gasoline",
    bodyType: "Sedan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnpYtRhRdR2B2JobF36LQLNlNTow-DQys5nSNP-5YfQEilPo0Ns3-_yUjDZCOqsenfBV7d5GUrytmM2ix1LPzByNxmm1cBeaAuom4LBYl5RxKLJjytwfqIUVtbWijdMvQqQCmdW680bSkdscsc6Cde-10laETSmFhujw38xpNv6Uj1efFwRWg83q-bNQ33DJmjZYVPwoEiPt4fAqodZ0js_5AFUSQoY4KIfYENPd74k3TSyhpstg5tmKTyxM4n612J1nDpfMA9AjI",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnpYtRhRdR2B2JobF36LQLNlNTow-DQys5nSNP-5YfQEilPo0Ns3-_yUjDZCOqsenfBV7d5GUrytmM2ix1LPzByNxmm1cBeaAuom4LBYl5RxKLJjytwfqIUVtbWijdMvQqQCmdW680bSkdscsc6Cde-10laETSmFhujw38xpNv6Uj1efFwRWg83q-bNQ33DJmjZYVPwoEiPt4fAqodZ0js_5AFUSQoY4KIfYENPd74k3TSyhpstg5tmKTyxM4n612J1nDpfMA9AjI",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 617,
    acceleration: "3.2 giây",
    topSpeed: "305 km/h",
    extColor: "Xám Donington Grey Metallic",
    intColor: "Da Merino Đen Aragon Cao Cấp",
    location: "Hầm Xe Sang VIP",
    description: "Mẫu sedan đầu bảng BMW M5 Competition 2022 đi cực ít, sở hữu khối động cơ V8 Twin-Turbo sản sinh công suất uy lực chuẩn xe đua trong bộ cánh sang trọng hàng đầu. Xe được trang bị sẵn phanh đĩa gốm carbon cao cấp, hệ thống ống xả thể thao M Sport và gói nâng cấp Executive đỉnh cao.",
    stockNo: "CH-56124"
  },
  {
    id: "audi-rs7",
    name: "Audi RS7 Sportback",
    brand: "Audi",
    price: 118000,
    year: 2021,
    specs: "Bản Vorsprung Cao Cấp",
    mileage: 15600,
    transmission: "Auto",
    fuel: "Gasoline",
    bodyType: "Coupe",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLahXu0rts6_1RrIK4qeAliNEbw03qn44Sc6TmAa-TZ7oploUmGmvuin4SbrbE6bUFw6Mbe9vaZ7W5a7sY5swVUYrGFJf394U1pJ-mzUVDs2d1vFeJUYWZ34eowHwlblKd44JNk1kqAA-9kbsPH9GB2m2PeucU_o5F8-MKAMu2eHpVvtHOtb3vpQS925YBoG72zNxhVBBAgIQ4lWp8VqTcIMk-5TcUD6_Naf_5dTnT-3-TF0z5MtHTYZyoDJ_Nkt_fSEuIriGkIa4",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLahXu0rts6_1RrIK4qeAliNEbw03qn44Sc6TmAa-TZ7oploUmGmvuin4SbrbE6bUFw6Mbe9vaZ7W5a7sY5swVUYrGFJf394U1pJ-mzUVDs2d1vFeJUYWZ34eowHwlblKd44JNk1kqAA-9kbsPH9GB2m2PeucU_o5F8-MKAMu2eHpVvtHOtb3vpQS925YBoG72zNxhVBBAgIQ4lWp8VqTcIMk-5TcUD6_Naf_5dTnT-3-TF0z5MtHTYZyoDJ_Nkt_fSEuIriGkIa4",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 591,
    acceleration: "3.5 giây",
    topSpeed: "305 km/h",
    extColor: "Xám Xi Măng Nardo Gray",
    intColor: "Da Valcona Đen Chỉ Đỏ Thể Thao",
    location: "Showroom Trung Tâm",
    description: "Kiệt tác Coupe 4 cửa phong cách thể thao vượt thời gian. Chiếc Audi RS7 Vorsprung này kết hợp hoàn hảo giữa khối động cơ V8 tăng áp kép mạnh mẽ với ngoại hình viền đen khí động học Black Optic cá tính. Xe sở hữu hệ thống âm thanh hi-fi Bang & Olufsen đỉnh cao và ốp sợi carbon sang trọng.",
    stockNo: "CH-12480"
  },
  {
    id: "porsche-911",
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    price: 125500,
    year: 2023,
    specs: "Gói Kích Hoạt Thể Thao",
    mileage: 2300,
    transmission: "Manual",
    fuel: "Gasoline",
    bodyType: "Coupe",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnLnrGwVmNYClz5AJGp1jOW-zK2cfhDebRGYdwuoS_3AziCnIAtHbqsIzebCELlhtBX3sfA2vMxsBp640zb9GgV-QtPXIMJiS7GN8fV6Cyy3GWqb09bNeN8nLuCpbOhLqQrj7xcfgImLjjlNEET0eLvX4bm-zQfwyqJYn-QA8uEaX6Ga7Tb8hq34M9K3chnHkrSObyTnlRzZpLLgrwEnyf0hMNtIWfn-Gfyvxg_lNcXePylh9t4TPzCHjQ5G6drBVjJDGBAGIQJPw",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnLnrGwVmNYClz5AJGp1jOW-zK2cfhDebRGYdwuoS_3AziCnIAtHbqsIzebCELlhtBX3sfA2vMxsBp640zb9GgV-QtPXIMJiS7GN8fV6Cyy3GWqb09bNeN8nLuCpbOhLqQrj7xcfgImLjjlNEET0eLvX4bm-zQfwyqJYn-QA8uEaX6Ga7Tb8hq34M9K3chnHkrSObyTnlRzZpLLgrwEnyf0hMNtIWfn-Gfyvxg_lNcXePylh9t4TPzCHjQ5G6drBVjJDGBAGIQJPw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 379,
    acceleration: "4.0 giây",
    topSpeed: "293 km/h",
    extColor: "Trắng Ánh Kim Carrara White",
    intColor: "Da Nappa Đỏ Bordeaux Thượng Hạng",
    location: "Hầm Xe Sang VIP",
    description: "Sự kết nối thuần khiết sau tay lái. Chiếc Porsche 911 Carrera 2023 được trang bị hộp số sàn 7 cấp hiếm có, gói kích hoạt thể thao Sport Chrono cùng ống xả thể thao chính hãng. Xe một đời chủ, bảo quản kỹ lưỡng trong garage chuyên dụng với tình trạng mới xuất xưởng nguyên bản.",
    stockNo: "CH-91103"
  },
  {
    id: "mercedes-s580",
    name: "Mercedes-Benz S 580",
    brand: "Mercedes-Benz",
    price: 114300,
    year: 2022,
    specs: "Bản Thương Gia Executive",
    mileage: 18200,
    transmission: "Auto",
    fuel: "Hybrid",
    bodyType: "Sedan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBq6qOyYfEgT2W7MDCoNJWUBdQRG5rzV9omEXBmY5-rDVCLScSg8XCC0XWTM1ZVEXK7zK51CYOL34fCn6bTFyZvXWdW-tIDAnsJkxPH74O-D_ne0nMOu9T7zabQgL_WDlgHfp3tkITLQ66q_OEbM1hhE3-fw8MP-jeKMqONPCigzDoAkpjWbbHEkWOKMlquxUNqEcEjoo8PiB3xBLMuweJE_fv3dB-K6syCqd4gp64jJcu3W2M4w-lYrDX_66kN_E01AcCauBuAitE",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBq6qOyYfEgT2W7MDCoNJWUBdQRG5rzV9omEXBmY5-rDVCLScSg8XCC0XWTM1ZVEXK7zK51CYOL34fCn6bTFyZvXWdW-tIDAnsJkxPH74O-D_ne0nMOu9T7zabQgL_WDlgHfp3tkITLQ66q_OEbM1hhE3-fw8MP-jeKMqONPCigzDoAkpjWbbHEkWOKMlquxUNqEcEjoo8PiB3xBLMuweJE_fv3dB-K6syCqd4gp64jJcu3W2M4w-lYrDX_66kN_E01AcCauBuAitE",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 496,
    acceleration: "4.4 giây",
    topSpeed: "250 km/h",
    extColor: "Đen Ánh Kim Obsidian Black",
    intColor: "Da Nappa Đặc Quyền Nâu Sienna",
    location: "Showroom Trung Tâm",
    description: "Đỉnh cao xe sang dành cho giới tinh hoa và doanh nhân. Bản S 580 Executive Line trang bị động cơ V8 tăng áp kép kết hợp trợ lực điện nhẹ Mild-Hybrid, hệ thống đánh lái trục sau linh hoạt, hàng ghế thương gia tích hợp chế độ massage đá nóng đa điểm và giao diện hiển thị 3D MBUX tối tân.",
    stockNo: "CH-58018"
  },
  {
    id: "mclaren-720s",
    name: "McLaren 720S Spider",
    brand: "McLaren",
    price: 295000,
    year: 2021,
    specs: "Bản Hiệu Năng Siêu Xe",
    mileage: 4500,
    transmission: "Auto",
    fuel: "Gasoline",
    bodyType: "Spider",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsSweqL-u_BdLQ4jGh9gf8bngmc6mfqQ_1hLw99KCGi8iMlpFEkgrr8yuk69qvKffiuTF_dSUpU-AO25fTdM-riT2qY-Dq5iE0yw-vWa-Wd-md_t37sTDB0wGIdyJ4Wsk-DFi8XDQ4sWjTEChYhj_iZji_jHCvUly67wclmcMyMT9WfWZ_PwQ5yvZXOudwgYCR83xHCRbQI_yF1ehIZfI0ZteJWRqyUaNMWF_QwBmwgbAj7w0PInpyzsUkc3GNTS09C7BiqrdbMGY",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsSweqL-u_BdLQ4jGh9gf8bngmc6mfqQ_1hLw99KCGi8iMlpFEkgrr8yuk69qvKffiuTF_dSUpU-AO25fTdM-riT2qY-Dq5iE0yw-vWa-Wd-md_t37sTDB0wGIdyJ4Wsk-DFi8XDQ4sWjTEChYhj_iZji_jHCvUly67wclmcMyMT9WfWZ_PwQ5yvZXOudwgYCR83xHCRbQI_yF1ehIZfI0ZteJWRqyUaNMWF_QwBmwgbAj7w0PInpyzsUkc3GNTS09C7BiqrdbMGY",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzZXpXROmmXBs11JeGm9XKy1Jag3cmP6ghVOBF_RVWmYn9pDCNafxNUNp8h3cqQbleY5smKqWojXDHyqvCOCKzEtYSQDK0HGFQ_83XcI4s7Fpcmvt4R2CHsKjkFIhXWtShy6P06xCgtWhxRqcKB0C-nPpj2yk6E9ritNQCPmugm3D0UKjmGTb3LJhcbdxULOupXXW6CWErrI655wg263z4-C_UuNps71Dhtw1PkptR-_o-Yi-yiaIq9giGdw4snEsolndmsykc6w",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH0qE6J_l3UkwtwHWQfiJcch5oMqPPQDQw3QORPMHJlJAPuAMxobaI_J7fbK2zB0yI1aw86qVJCKQb2puiY-XI15Ccud5YdONCNFIgwKPv5ukEGQjRQvP5poGEXBAA0g2j6kx1RdE4F-6RG2Q68V6Xa_G9myyrr_NE7PDCG8jvxQMs9AIuHUmvoHTJ4ZPyytY13fpZGS-HLVP1j8hRHmpb38Pj4_C1x-dXmxoIidUGz0UTJbzOYmCqRm8oS0kgCPO43-SgQywBKU"
    ],
    hp: 710,
    acceleration: "2.8 giây",
    topSpeed: "341 km/h",
    extColor: "Cam Đặc Trưng McLaren Orange",
    intColor: "Da Lộn Alcantara Đen Thể Thao",
    location: "Hầm Xe Sang VIP",
    description: "Trải nghiệm siêu tốc độ phóng khoáng cùng thiết kế mui trần quyến rũ. Siêu phẩm McLaren 720S Spider 2021 trang bị gói nâng cấp sợi carbon siêu nhẹ quanh thân xe, bộ mâm thể thao đúc đắt giá, pô nổ thể thao uy lực và cánh gió phân phối lực ép chủ động. Xe giữ độ mới tuyệt hảo không một vết xước.",
    stockNo: "CH-72011"
  }
];
