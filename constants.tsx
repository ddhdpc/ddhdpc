import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Feature, MenuItem, NavItem, ContactInfo } from "./types";

// ĐÂY LÀ LINK THỰC ĐƠN - Bạn chỉ cần thay đổi link ở đây là tất cả các nút sẽ tự cập nhật
export const MENU_LINK = "https://drive.google.com/file/d/11qV1xfAhmh_XexT1UffbBOeGp24hy7s6/view?usp=drive_link";

// Link Google Maps chính thức
export const GOOGLE_MAPS_LINK = "https://www.google.com/maps/place/Sushi+Tei+Vietnam+(AEON+MALL+H%E1%BA%A3i+Ph%C3%B2ng+L%C3%AA+Ch%C3%A2n)/@20.8328679,106.679755,17z/data=!4m6!3m5!1s0x314a7189d3cb35cd:0x24da5bf8d970566b!8m2!3d20.8328629!4d106.6823353!16s%2Fg%2F11v_072ztk?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA2N0gBUAM%3D";

export const NAV_ITEMS: NavItem[] = [
  { label: "Giới thiệu", href: "#intro" },
  { label: "Không gian", href: "#interior" },
  { label: "Thực đơn", href: MENU_LINK, target: "_blank" }, // Đã cập nhật để mở link Drive
  { label: "Liên hệ", href: "#contact" },
];

export const CONTACT_INFO: ContactInfo[] = [
  { 
    icon: MapPin, 
    text: "Tầng 1 T116, AEON MALL Hải Phòng - 10 Võ Nguyên Giáp, Phường Lê Chân, Thành phố Hải Phòng.",
    href: GOOGLE_MAPS_LINK // Sử dụng link bản đồ thống nhất
  },
  { 
    icon: Phone, 
    text: "0799 169 418", 
    href: "tel:0799169418" 
  },
  { 
    icon: Clock, 
    text: "10:00 - 21:30 (Hàng ngày)", 
  },
  { 
    icon: Mail, 
    text: "ssthaiphong@indining.com.vn",
    href: "mailto:ssthaiphong@indining.com.vn"
  }
];

export const INTERIOR_FEATURES: Feature[] = [
  {
    title: "Vườn Tre Tĩnh Tại",
    description: "Lấy cảm hứng từ rừng tre Arashiyama, không gian xanh mát mang lại sự bình yên tuyệt đối giữa lòng trung tâm thương mại sầm uất.",
    image: "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/488572029_986349663710418_3842545520633479100_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFNftYZwU-vWn4VhSbDjIMfswsO71xhIYGzCw7vXGEhgUiR81X4KfKKrvC5VW02Yw7NeIwQG7fstb7lvReYdzHe&_nc_ohc=nyOABEY1YBUQ7kNvwGNiH9Z&_nc_oc=Adkv-MsxKzH6ct9q9avuFqTMMo1Rp6IdYzYhYjYvb6unuQIIoi3MgE1eXFAHVnueFNM&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=Xa7Ss9e34TmSRpwdgetDOQ&oh=00_AfmXPQ10RCU8M6ErTpRJ9N4GInqNs0MDyxYwUzp8L8RMBw&oe=6958AC5F",
    alt: "Bamboo garden interior"
  },
  {
    title: "Ánh Sáng Lồng Đèn",
    description: "Hệ thống đèn lồng thủ công truyền thống tỏa ánh sáng vàng ấm áp, gợi nhắc về những lễ hội mùa hè rực rỡ tại Nhật Bản.",
    image: "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488255352_986337907044927_1284570272354179105_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGH_eVQZjUV-fQi3agZa6WcQb8T2wRVL2lBvxPbBFUvaW5XJaTvx0oafzFHEjIThS-MT8aw3XrgdcNlI3EAUSW8&_nc_ohc=mgcnAIgv5T8Q7kNvwF31ciQ&_nc_oc=AdkXQOEGZ811Kd1WrImXObyyeF5sow6rhFUhKiyWCsjpHABBZGui9p3Mn8k5ZoSYH8U&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=-rOOf8HlxV5754iCZ1oRyQ&oh=00_AflUcDygsmxBTUTAJiuacfrIKS7bOzULOuVKUlYyUmsW1w&oe=69593173",
    alt: "Japanese lanterns"
  },
  {
    title: "Giao Hòa Thiên Nhiên",
    description: "Lối đi lát đá, bàn ăn kết hợp chất liệu gỗ mộc và cây xanh tạo nên sự cân bằng hoàn hảo theo triết lý Zen.",
    image: "https://scontent.fhan14-3.fna.fbcdn.net/v/t39.30808-6/488517591_986337897044928_4606807033099839226_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEZsDMWNqd42OBymcuTdoCecCFX4E_nPIhwIVfgT-c8iBlQWt3U2pOeTNpo1xZtYHUvUWhUAoXP1uZPiqWlsQWs&_nc_ohc=4wonPLpmcogQ7kNvwH90qqS&_nc_oc=Adka31mVX5iNWrMUw1JeWDJzWYjoppI7HQcVLnrJzUKw3kczidyvGZoq03065yvpqPs&_nc_zt=23&_nc_ht=scontent.fhan14-3.fna&_nc_gid=kwT7R-g6_AfbPNQ_9NstpQ&oh=00_Afl48qgZGlwGMHfbizrhBYK4DTWs7P620GnMUbeI7Nnqhg&oe=6958B46F",
    alt: "Stone path and wooden tables"
  }
];

export const SIGNATURE_MENU: MenuItem[] = [
  {
    name: "Sashimi Cá Hồi Bay - Sashimi Salmon Noodles",
    description: "Discover Culinary Art — Tinh hoa trong nghệ thuật ẩm thực Nhật.",
    price: "Chỉ từ 499.000 VNĐ",
    image: "https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/487416112_986376503707734_4772397481692091463_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGu8D9gI2Dreep853g3ZQnD7d8rd6tEqmvt3yt3q0Sqa8SOmw3wowp8ZGClLfcM4Xd0BilwXdKBK-fvXXghRLxS&_nc_ohc=ltyPBAcPOPkQ7kNvwHTKE1E&_nc_oc=AdkBpK7juFYGJqNL47Y9xWn20wsmeld_WpAvKSLeUU0g4U-3FrBoVPI4e0aN4TkHPms&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=70-joAtZgh2CO8vJSMbitQ&oh=00_AfkJL719SBrrEZuFIUJiajswFbz5TWweTMZYIVlvzmdZ4Q&oe=6958165B",
    tag: "Signature"
  },
  {
    name: 'Set Sashimi Tổng Hợp Sushi Tei "King" - Sushi Tei Sashimi Moriawase "King"',
    description: "Kho báu từ Đại Dương.",
    price: "Chỉ từ 1.450.000 VNĐ",
    image: "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/487484947_986376527041065_4281090434194749797_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFFVzeh57u1T4KN0tzwdDLZCu1UUYQ3KGkK7VRRhDcoadAt9HWRkmNgABw9CIh4d3xijpzaEWdfyM81Tv-_Ugi7&_nc_ohc=PEtDxOccsJgQ7kNvwGE2mFj&_nc_oc=Adl3nK8P1Hhsqf2ecLfL9FUrxlWddlOkezAQuZvuFLhI4c1LQsuEneZIXcZRGNHUcOk&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=VaZulIV6hupUDkDulukHyg&oh=00_Aflyn3rhVnGEwY4mZl2hfDtfZIGJ6SZyeiCzuz0SwjjV9w&oe=6957F22A",
    tag: "Best Seller"
  },
  {
    name: "Fuji Beef Premium Rolls",
    description: "Sự kết hợp hoàn hảo giữa những lát bơ sáp béo ngậy cùng với thịt bò Fuji thượng hạng,mọng nước bên trong giòn rụm bên ngoài.",
    price: "280.000 VNĐ",
    image: "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488070257_987088996969818_7727871740929771564_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEku6TO5-puFNmc00FMkRFMtlHO6g3QEaG2Uc7qDdARofr_CLEVzSCUBv0FwxxMBtMsjZ1S-tSGp0cJXd8_jUyR&_nc_ohc=pL28h1Vuu9IQ7kNvwGS1HMk&_nc_oc=AdkYyzulOLYiGrp26RJfq7PO8xmuXex9ac-rO9FEngodivV7E9xavzvcs5G5gAX1L5Y&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=A0OsopF-38WRO7jucCe38w&oh=00_AflNRO5MIa8TmJt7OJZdxUU3gKlwScpa-_adIrc17seUeA&oe=69581AC5"
  },
  {
    name: "FUYU Festive Feast - Set",
    description: "FUYU Festive Feast - Thưởng vị mùa Đông giữa sắc màu lễ hội.",
    price: "Giá set: 999.000++/set (phù hợp 2-3 khách)",
    image: "https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/598292467_1183956100616439_1061015010431374545_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEcVbPUPWsL52tKALUhhmDtRCL8oOqYKEtEIvyg6pgoS0pJBr4GZEmui-uiB3dbkXgBw2QHUe4I2IrgZpkKB26L&_nc_ohc=_cxwlF11ABwQ7kNvwFagHZK&_nc_oc=AdlAHIfN97txBKy1oOuO6qbx87hUOGUnau5d8emOWfGTmy_VQNGeEspFRWIygXdCuy4&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=Y9lKUHtX8_nIAH4xko22lg&oh=00_AfnbF0DwnS5PL2hhIJCHBo0FpsBj_2az4xQS1HzzsWB_0A&oe=695824E7"
  }
];