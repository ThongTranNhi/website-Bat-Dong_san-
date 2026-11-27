// Data for Asteria Property Districts
const DISTRICT_DATA = {
  'thao-dien': {
    id: 'thao-dien',
    name: 'Thảo Điền',
    region: 'TP. Thủ Đức · TP. Hồ Chí Minh',
    total: 124,
    center: [10.8120, 106.7335],
    zoom: 14,
    description: 'Bán đảo ven sông Sài Gòn, nơi hội tụ cộng đồng quốc tế văn minh, các trường quốc tế danh tiếng và những căn biệt thự ven sông cùng căn hộ cao cấp bậc nhất.',
    projects: [
      { name: "Masteri Thảo Điền", address: "159 Xa Lộ Hà Nội, Thảo Điền", type: "Căn hộ", priceMin: 4.5, priceMax: 9.8, areaMin: 53, areaMax: 110, lat: 10.8015, lng: 106.7388 },
      { name: "D'Edge Thảo Điền", address: "207 Nguyễn Văn Hưởng, Thảo Điền", type: "Căn hộ cao cấp", priceMin: 12.5, priceMax: 29.0, areaMin: 65, areaMax: 170, lat: 10.8172, lng: 106.7308 },
      { name: "Gateway Thảo Điền", address: "02 Lê Thước, Thảo Điền", type: "Căn hộ cao cấp", priceMin: 7.8, priceMax: 19.5, areaMin: 55, areaMax: 145, lat: 10.8028, lng: 106.7371 },
      { name: "Thảo Điền Pearl", address: "12 Quốc Hương, Thảo Điền", type: "Căn hộ", priceMin: 6.2, priceMax: 14.0, areaMin: 95, areaMax: 135, lat: 10.8008, lng: 106.7318 },
      { name: "Q2 Thao Dien", address: "Võ Trường Toản, Thảo Điền", type: "Căn hộ & Penthouse", priceMin: 8.8, priceMax: 35.0, areaMin: 53, areaMax: 210, lat: 10.8041, lng: 106.7415 },
      { name: "Holm Villas Thảo Điền", address: "145 Nguyễn Văn Hưởng, Thảo Điền", type: "Biệt thự ven sông", priceMin: 68.0, priceMax: 155.0, areaMin: 320, areaMax: 850, lat: 10.8202, lng: 106.7302 },
      { name: "Fideco Riverview", address: "14 Thảo Điền, Thảo Điền", type: "Căn hộ view sông", priceMin: 5.8, priceMax: 12.0, areaMin: 105, areaMax: 140, lat: 10.8055, lng: 106.7285 },
      { name: "The Ascent Thảo Điền", address: "58 Quốc Hương, Thảo Điền", type: "Căn hộ xanh", priceMin: 5.2, priceMax: 11.5, areaMin: 67, areaMax: 105, lat: 10.8049, lng: 106.7324 },
      { name: "Xi Riverview Palace", address: "190 Nguyễn Văn Hưởng, Thảo Điền", type: "Căn hộ hạng sang", priceMin: 14.0, priceMax: 32.0, areaMin: 145, areaMax: 202, lat: 10.8228, lng: 106.7285 },
      { name: "The Nassim Thảo Điền", address: "30 Đường số 11, Thảo Điền", type: "Căn hộ thang máy riêng", priceMin: 16.5, priceMax: 38.0, areaMin: 84, areaMax: 160, lat: 10.8035, lng: 106.7380 },
      { name: "Thảo Điền Green", address: "192 Nguyễn Văn Hưởng, Thảo Điền", type: "Căn hộ mới", priceMin: 7.9, priceMax: 18.2, areaMin: 60, areaMax: 130, lat: 10.8215, lng: 106.7288 },
      { name: "King Crown Village", address: "200 Nguyễn Văn Hưởng, Thảo Điền", type: "Biệt thự phố", priceMin: 55.0, priceMax: 120.0, areaMin: 280, areaMax: 450, lat: 10.8190, lng: 106.7305 },
      { name: "Tropic Garden", address: "49 Đường 66, Thảo Điền", type: "Căn hộ", priceMin: 4.8, priceMax: 11.0, areaMin: 72, areaMax: 125, lat: 10.8105, lng: 106.7345 },
      { name: "Biệt thự Eden Thảo Điền", address: "122 Nguyễn Văn Hưởng, Thảo Điền", type: "Biệt thự compound", priceMin: 60.0, priceMax: 135.0, areaMin: 350, areaMax: 600, lat: 10.8145, lng: 106.7290 },
      { name: "Biệt thự Kim Sơn", address: "Đường số 12, Thảo Điền", type: "Biệt thự phố", priceMin: 42.0, priceMax: 88.0, areaMin: 250, areaMax: 420, lat: 10.8060, lng: 106.7340 },
      { name: "Hoàng Anh Riverview", address: "37 Nguyễn Văn Hưởng, Thảo Điền", type: "Căn hộ ven sông", priceMin: 4.9, priceMax: 9.5, areaMin: 138, areaMax: 177, lat: 10.8115, lng: 106.7360 },
      { name: "Thảo Điền Sapphire", address: "Nguyễn Văn Hưởng, Thảo Điền", type: "Biệt thự sông", priceMin: 75.0, priceMax: 160.0, areaMin: 400, areaMax: 900, lat: 10.8175, lng: 106.7288 },
      { name: "River Garden Thảo Điền", address: "170 Nguyễn Văn Hưởng, Thảo Điền", type: "Căn hộ cao cấp", priceMin: 6.5, priceMax: 15.0, areaMin: 135, areaMax: 180, lat: 10.8155, lng: 106.7320 },
      { name: "Masteri An Phú", address: "179 Xa Lộ Hà Nội, Thảo Điền", type: "Căn hộ", priceMin: 4.2, priceMax: 8.5, areaMin: 51, areaMax: 99, lat: 10.8025, lng: 106.7440 },
      { name: "Biệt thự Tống Hữu Định", address: "Tống Hữu Định, Thảo Điền", type: "Biệt thự vườn", priceMin: 38.0, priceMax: 85.0, areaMin: 220, areaMax: 380, lat: 10.8040, lng: 106.7300 }
    ]
  },
  'thu-thiem': {
    id: 'thu-thiem',
    name: 'Thủ Thiêm',
    region: 'TP. Thủ Đức · TP. Hồ Chí Minh',
    total: 86,
    center: [10.7745, 106.7175],
    zoom: 14,
    description: 'Trung tâm tài chính - thương mại quốc tế mới của Đông Nam Á, nơi sở hữu những tòa tháp căn hộ biểu tượng và bờ sông Sài Gòn đối diện trực diện Quận 1.',
    projects: [
      { name: "The Metropole - The Galleria", address: "Khu chức năng số 1, Thủ Thiêm", type: "Căn hộ hạng sang", priceMin: 11.0, priceMax: 26.0, areaMin: 55, areaMax: 120, lat: 10.7765, lng: 106.7115 },
      { name: "The Metropole - The Opera", address: "Bán đảo Thủ Thiêm, TP. Thủ Đức", type: "Căn hộ trực diện sông", priceMin: 18.5, priceMax: 45.0, areaMin: 75, areaMax: 180, lat: 10.7758, lng: 106.7108 },
      { name: "The Metropole - The Crest", address: "Đại lộ Vòng Cung, Thủ Thiêm", type: "Căn hộ cao cấp", priceMin: 13.0, priceMax: 32.0, areaMin: 79, areaMax: 150, lat: 10.7775, lng: 106.7128 },
      { name: "Empire City - Cove Residences", address: "Khu 2B, Thủ Thiêm", type: "Căn hộ hướng sông", priceMin: 19.0, priceMax: 55.0, areaMin: 86, areaMax: 220, lat: 10.7675, lng: 106.7122 },
      { name: "Empire City - Linden & Tilia", address: "Mai Chí Thọ, Thủ Thiêm", type: "Căn hộ cao cấp", priceMin: 9.5, priceMax: 24.0, areaMin: 64, areaMax: 155, lat: 10.7690, lng: 106.7145 },
      { name: "Empire City - Nara Residences", address: "Phân khu 2B, Thủ Thiêm", type: "Căn hộ cao cấp", priceMin: 14.0, priceMax: 38.0, areaMin: 80, areaMax: 170, lat: 10.7682, lng: 106.7135 },
      { name: "The River Thủ Thiêm", address: "Ngay chân cầu Thủ Thiêm 1", type: "Căn hộ công viên ven sông", priceMin: 15.0, priceMax: 38.0, areaMin: 82, areaMax: 185, lat: 10.7850, lng: 106.7185 },
      { name: "Zeit River Thủ Thiêm", address: "Đường Nguyễn Cơ Thạch, Thủ Thiêm", type: "Căn hộ chuẩn GS E&C", priceMin: 12.0, priceMax: 30.0, areaMin: 60, areaMax: 160, lat: 10.7815, lng: 106.7165 },
      { name: "Khu đô thị Sala - Sarimi", address: "Đường Hoàng Thế Thiện, An Lợi Đông", type: "Căn hộ cao cấp Sala", priceMin: 8.5, priceMax: 18.0, areaMin: 88, areaMax: 135, lat: 10.7695, lng: 106.7225 },
      { name: "Khu đô thị Sala - Sarica", address: "Công viên Sala, An Lợi Đông", type: "Căn hộ công viên", priceMin: 14.5, priceMax: 32.0, areaMin: 105, areaMax: 160, lat: 10.7680, lng: 106.7250 },
      { name: "Khu đô thị Sala - Sarina", address: "Đường B2, KĐT Sala, Thủ Thiêm", type: "Căn hộ", priceMin: 9.2, priceMax: 20.0, areaMin: 90, areaMax: 145, lat: 10.7710, lng: 106.7240 },
      { name: "Biệt thự Saroma Sala", address: "Đường số 5, KĐT Sala, Thủ Thiêm", type: "Biệt thự sinh thái", priceMin: 95.0, priceMax: 220.0, areaMin: 350, areaMax: 700, lat: 10.7660, lng: 106.7265 }
    ]
  },
  'phu-my-hung': {
    id: 'phu-my-hung',
    name: 'Phú Mỹ Hưng',
    region: 'Quận 7 · TP. Hồ Chí Minh',
    total: 97,
    center: [10.7265, 106.7150],
    zoom: 14,
    description: 'Đô thị sinh thái kiểu mẫu hoàn chỉnh nhất Việt Nam, nổi tiếng với không gian cây xanh ngập tràn, công viên ven sông và hạ tầng giáo dục, y tế chuẩn quốc tế.',
    projects: [
      { name: "Midtown - The Peak", address: "Đường Nguyễn Lương Bằng, Phú Mỹ Hưng", type: "Căn hộ Sakura Park", priceMin: 8.5, priceMax: 22.0, areaMin: 78, areaMax: 145, lat: 10.7235, lng: 106.7195 },
      { name: "Midtown - The Signature", address: "Phú Mỹ Hưng, Quận 7", type: "Căn hộ cao cấp", priceMin: 7.2, priceMax: 18.0, areaMin: 75, areaMax: 130, lat: 10.7248, lng: 106.7180 },
      { name: "Cardinal Court", address: "Đường Raymondienne, Phú Mỹ Hưng", type: "Căn hộ xanh EDGE", priceMin: 9.0, priceMax: 21.0, areaMin: 84, areaMax: 175, lat: 10.7285, lng: 106.7145 },
      { name: "The Antonia", address: "Nguyễn Lương Bằng, Tân Phú, Q7", type: "Căn hộ nghỉ dưỡng", priceMin: 6.8, priceMax: 15.5, areaMin: 76, areaMax: 115, lat: 10.7220, lng: 106.7190 },
      { name: "The Ascentia", address: "Nguyễn Lương Bằng, Phú Mỹ Hưng", type: "Căn hộ cao cấp", priceMin: 7.5, priceMax: 16.5, areaMin: 75, areaMax: 120, lat: 10.7228, lng: 106.7185 },
      { name: "Scenic Valley 1 & 2", address: "Tôn Dật Tiên, Tân Phú, Quận 7", type: "Căn hộ view sân golf", priceMin: 4.8, priceMax: 10.5, areaMin: 70, areaMax: 110, lat: 10.7305, lng: 106.7105 },
      { name: "Happy Valley", address: "Nguyễn Văn Linh, Phú Mỹ Hưng", type: "Căn hộ công viên", priceMin: 5.5, priceMax: 12.5, areaMin: 81, areaMax: 135, lat: 10.7315, lng: 106.7080 },
      { name: "Green Valley", address: "Đường Nguyễn Đổng Chi, Phú Mỹ Hưng", type: "Căn hộ", priceMin: 4.6, priceMax: 9.8, areaMin: 88, areaMax: 128, lat: 10.7325, lng: 106.7120 },
      { name: "Riverside Residence", address: "Nguyễn Lương Bằng, Phú Mỹ Hưng", type: "Căn hộ ven sông", priceMin: 6.2, priceMax: 16.0, areaMin: 82, areaMax: 180, lat: 10.7185, lng: 106.7210 },
      { name: "Biệt thự lâu đài Chateau", address: "Đường 19, Phú Mỹ Hưng, Quận 7", type: "Biệt thự lâu đài", priceMin: 85.0, priceMax: 250.0, areaMin: 450, areaMax: 950, lat: 10.7170, lng: 106.7240 },
      { name: "Biệt thự Nam Viên", address: "Khu Nam Viên, Phú Mỹ Hưng", type: "Biệt thự đơn lập", priceMin: 48.0, priceMax: 110.0, areaMin: 280, areaMax: 420, lat: 10.7205, lng: 106.7225 },
      { name: "Biệt thự Mỹ Gia", address: "Khu Mỹ Gia, Phú Mỹ Hưng", type: "Biệt thự phố", priceMin: 38.0, priceMax: 75.0, areaMin: 200, areaMax: 320, lat: 10.7255, lng: 106.7160 }
    ]
  },
  'quan-1': {
    id: 'quan-1',
    name: 'Quận 1',
    region: 'Trung tâm TP. Hồ Chí Minh',
    total: 53,
    center: [10.7790, 106.6995],
    zoom: 14,
    description: 'Trái tim di sản và phồn hoa của Sài Gòn, nơi hội tụ những bất động sản danh giá nhất, mang giá trị sưu tầm và khả năng khai thác thương mại vô giá.',
    projects: [
      { name: "Grand Marina Saigon", address: "02 Tôn Đức Thắng, Bến Nghé, Quận 1", type: "Căn hộ hàng hiệu Marriott", priceMin: 22.0, priceMax: 85.0, areaMin: 51, areaMax: 180, lat: 10.7845, lng: 106.7075 },
      { name: "The Marq", address: "29B Nguyễn Đình Chiểu, Đa Kao, Quận 1", type: "Căn hộ hạng sang", priceMin: 14.5, priceMax: 48.0, areaMin: 52, areaMax: 145, lat: 10.7885, lng: 106.6995 },
      { name: "The Grand Manhattan", address: "17 Cô Bắc, Cô Giang, Quận 1", type: "Căn hộ cao cấp", priceMin: 11.5, priceMax: 32.0, areaMin: 68, areaMax: 105, lat: 10.7610, lng: 106.6925 },
      { name: "Vinhomes Golden River", address: "Số 2 Tôn Đức Thắng, Bến Nghé, Quận 1", type: "Căn hộ Ba Son ven sông", priceMin: 8.5, priceMax: 36.0, areaMin: 50, areaMax: 160, lat: 10.7875, lng: 106.7085 },
      { name: "Lancaster Legacy", address: "230 Nguyễn Trãi, Nguyễn Cư Trinh, Q1", type: "Căn hộ trung tâm", priceMin: 10.5, priceMax: 28.0, areaMin: 50, areaMax: 140, lat: 10.7645, lng: 106.6880 },
      { name: "D1 Mension", address: "608 Võ Văn Kiệt, Cầu Kho, Quận 1", type: "Căn hộ Somerset", priceMin: 7.8, priceMax: 19.5, areaMin: 69, areaMax: 103, lat: 10.7555, lng: 106.6875 },
      { name: "Penthouse Horizon Panorama", address: "214 Trần Quang Khải, Tân Định, Q1", type: "Penthouse", priceMin: 36.0, priceMax: 65.0, areaMin: 220, areaMax: 380, lat: 10.7925, lng: 106.6895 },
      { name: "Sailing Tower", address: "111A Pasteur, Bến Nghé, Quận 1", type: "Căn hộ", priceMin: 9.8, priceMax: 24.0, areaMin: 86, areaMax: 145, lat: 10.7790, lng: 106.6965 }
    ]
  }
};

const PROPERTY_IMAGES = [
  "assets/hero-villa.png",
  "https://images.squarespace-cdn.com/content/v1/60f585a00f3ae7079fb8b34c/1647225430079-YM3E9C8LMUTMHD1OU37V/Collins%2BArch%2B-%2B447%2BCollins%2BStreet%2C%2BMelbourne%2BVIC%2B3000%2B-%2BTownly%2B-%2B3.jpg",
  "https://img.zumpercdn.com/849892344/1280x960?auto=format",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
];

function generateDistrictListings(districtKey) {
  const d = DISTRICT_DATA[districtKey];
  if (!d) return [];

  const items = [];
  const total = d.total;
  const numProjects = d.projects.length;

  for (let i = 0; i < total; i++) {
    const projIndex = i % numProjects;
    const proj = d.projects[projIndex];
    const imgIndex = (i * 3 + (i % 5)) % PROPERTY_IMAGES.length;
    
    const isVilla = proj.type.includes("Biệt thự");
    const beds = isVilla ? (4 + (i % 3)) : ((i % 3) + 1);
    const baths = Math.max(1, beds - (i % 2 === 0 ? 0 : 1));
    
    const areaSpread = proj.areaMax - proj.areaMin;
    const area = Math.round(proj.areaMin + ((i * 17) % 100) / 100 * areaSpread);

    const priceSpread = proj.priceMax - proj.priceMin;
    const rawPrice = proj.priceMin + ((i * 23) % 100) / 100 * priceSpread;
    const price = Math.round(rawPrice * 10) / 10;
    const priceM2 = Math.round((price * 1000) / area);

    // Precise coordinate placement strictly within the building/compound grounds (max 5-8 meters)
    const unitStep = Math.floor(i / numProjects);
    const offsetLat = ((unitStep % 3) - 1) * 0.00007;
    const offsetLng = (((unitStep + 1) % 3) - 1) * 0.00007;
    const lat = proj.lat + offsetLat;
    const lng = proj.lng + offsetLng;

    const titles = [
      `Căn hộ ${beds}PN ${proj.name} view sông thoáng đãng`,
      `Bán căn hộ ${proj.name} nội thất cao cấp full option`,
      `${proj.type} ${proj.name} tầng cao đón gió`,
      `Chính chủ gửi bán ${proj.name} giá tốt nhất thị trường`,
      `Căn góc 2 mặt thoáng tại ${proj.name} phong cách resort`,
      `Căn hộ ${proj.name} ban công rộng, view trực diện skyline`,
      `${proj.type} tại ${proj.name} pháp lý minh bạch nhận nhà ngay`
    ];

    const title = titles[i % titles.length];

    items.push({
      id: `${d.id}-${i + 1}`,
      code: `AST-${1000 + i}`,
      title: title,
      projectName: proj.name,
      type: proj.type,
      address: proj.address,
      price: price,
      priceM2: priceM2,
      beds: beds,
      baths: baths,
      area: area,
      image: PROPERTY_IMAGES[imgIndex],
      lat: lat,
      lng: lng,
      has3D: (i % 3 === 0),
      verified: true,
      featured: (i % 4 === 0)
    });
  }

  return items;
}
