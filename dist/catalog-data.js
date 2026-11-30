/* ==========================================================================
   ASTERIA PROPERTY - CATALOG DATA (22 CATEGORIES x 14 PROPERTIES = 308 ITEMS)
   ========================================================================== */
(function () {
  const POOLS = {
    apartment: {
      exteriors: ['assets/vn-apt-exterior.jpg', 'assets/cat-apartment.jpg', 'assets/news-market-hcmc.jpg', 'assets/apt-1.jpg', 'assets/apt-4.jpg'],
      interiors: ['assets/vn-apt-interior.jpg', 'assets/apt-2.jpg', 'assets/apt-3.jpg', 'assets/apt-5.jpg'],
      features: ['assets/news-infrastructure-bridge.jpg', 'assets/news-wellness-villa.jpg', 'assets/news-legal-contract.jpg', 'assets/off-1.jpg']
    },
    chdv: {
      exteriors: ['assets/vn-townhouse-2.jpg', 'assets/cat-apartment.jpg', 'assets/apt-1.jpg', 'assets/vn-townhouse-modern.jpg', 'assets/news-market-hcmc.jpg'],
      interiors: ['assets/vn-apt-interior.jpg', 'assets/apt-2.jpg', 'assets/apt-3.jpg'],
      features: ['assets/news-infrastructure-bridge.jpg', 'assets/off-1.jpg', 'assets/news-legal-contract.jpg']
    },
    townhouse: {
      exteriors: ['assets/vn-townhouse-modern.jpg', 'assets/vn-townhouse-1.jpg', 'assets/vn-townhouse-2.jpg', 'assets/vn-townhouse-3.jpg', 'assets/vn-townhouse-4.jpg', 'assets/cat-townhouse.jpg'],
      interiors: ['assets/vn-apt-interior.jpg', 'assets/apt-2.jpg', 'assets/apt-3.jpg', 'assets/apt-1.jpg'],
      features: ['assets/off-2.jpg', 'assets/off-5.jpg', 'assets/news-market-hcmc.jpg', 'assets/news-infrastructure-bridge.jpg', 'assets/news-legal-contract.jpg']
    },
    villa: {
      exteriors: ['assets/vn-villa.jpg', 'assets/villa-1.jpg', 'assets/villa-2.jpg', 'assets/villa-3.jpg', 'assets/villa-4.jpg', 'assets/hero-villa.png'],
      interiors: ['assets/vn-apt-interior.jpg', 'assets/apt-5.jpg', 'assets/news-wellness-villa.jpg'],
      features: ['assets/news-legal-contract.jpg', 'assets/news-infrastructure-bridge.jpg', 'assets/cat-townhouse.jpg']
    },
    matpho: {
      exteriors: ['assets/vn-townhouse-modern.jpg', 'assets/vn-townhouse-1.jpg', 'assets/cat-commercial.jpg', 'assets/vn-townhouse-2.jpg', 'assets/off-1.jpg', 'assets/vn-townhouse-3.jpg', 'assets/vn-townhouse-4.jpg'],
      interiors: ['assets/off-2.jpg', 'assets/off-3.jpg', 'assets/off-4.jpg', 'assets/vn-apt-interior.jpg'],
      features: ['assets/off-5.jpg', 'assets/off-6.jpg', 'assets/news-legal-contract.jpg', 'assets/news-infrastructure-bridge.jpg']
    },
    shophouse: {
      exteriors: ['assets/cat-commercial.jpg', 'assets/off-1.jpg', 'assets/vn-townhouse-modern.jpg', 'assets/vn-townhouse-1.jpg', 'assets/vn-townhouse-2.jpg', 'assets/off-5.jpg'],
      interiors: ['assets/off-2.jpg', 'assets/off-3.jpg', 'assets/off-4.jpg', 'assets/vn-apt-interior.jpg'],
      features: ['assets/off-6.jpg', 'assets/news-infrastructure-bridge.jpg', 'assets/news-legal-contract.jpg']
    },
    land: {
      exteriors: ['assets/vn-dat-nen.jpg', 'assets/vn-dat-nen-river.jpg', 'assets/land-1.jpg', 'assets/land-2.jpg', 'assets/land-3.jpg', 'assets/land-5.jpg'],
      interiors: ['assets/land-4.jpg', 'assets/vn-farmstay.jpg', 'assets/news-infrastructure-bridge.jpg'],
      features: ['assets/news-market-hcmc.jpg', 'assets/news-legal-contract.jpg', 'assets/vn-villa.jpg']
    },
    farmstay: {
      exteriors: ['assets/vn-farmstay.jpg', 'assets/land-4.jpg', 'assets/resort-4.jpg', 'assets/resort-5.jpg', 'assets/vn-villa.jpg'],
      interiors: ['assets/villa-2.jpg', 'assets/resort-3.jpg', 'assets/vn-apt-interior.jpg'],
      features: ['assets/news-wellness-villa.jpg', 'assets/news-legal-contract.jpg', 'assets/news-infrastructure-bridge.jpg']
    },
    condotel: {
      exteriors: ['assets/vn-condotel.jpg', 'assets/resort-1.jpg', 'assets/resort-2.jpg', 'assets/resort-5.jpg'],
      interiors: ['assets/resort-3.jpg', 'assets/resort-4.jpg', 'assets/vn-apt-interior.jpg'],
      features: ['assets/news-wellness-villa.jpg', 'assets/villa-1.jpg', 'assets/news-legal-contract.jpg']
    },
    warehouse: {
      exteriors: ['assets/vn-warehouse-exterior.jpg', 'assets/wh-1.jpg', 'assets/wh-3.jpg', 'assets/wh-5.jpg'],
      interiors: ['assets/vn-warehouse-interior.jpg', 'assets/wh-2.jpg', 'assets/wh-4.jpg', 'assets/wh-6.jpg'],
      features: ['assets/cat-commercial.jpg', 'assets/off-1.jpg', 'assets/news-infrastructure-bridge.jpg', 'assets/news-legal-contract.jpg', 'assets/off-5.jpg']
    },
    office: {
      exteriors: ['assets/off-1.jpg', 'assets/off-3.jpg', 'assets/cat-commercial.jpg', 'assets/off-6.jpg'],
      interiors: ['assets/off-2.jpg', 'assets/off-4.jpg', 'assets/off-5.jpg', 'assets/vn-apt-interior.jpg'],
      features: ['assets/news-market-hcmc.jpg', 'assets/news-infrastructure-bridge.jpg', 'assets/news-legal-contract.jpg']
    }
  };

  const ADVISORS = [
    { name: 'Đặng Tuấn Anh', phone: '0901 234 567', role: 'Chuyên gia Thảo Điền' },
    { name: 'Nguyễn Thị Mai', phone: '0908 776 889', role: 'Cố vấn Thủ Thiêm' },
    { name: 'Lê Hoàng Long', phone: '0908 928 888', role: 'Chuyên gia Quận 1' },
    { name: 'Võ Quỳnh Chi', phone: '0912 345 678', role: 'Trưởng ban Phú Mỹ Hưng' }
  ];

  const PROJECTS_BY_TYPE = {
  "nha_rieng": [
    {
      "name": "Hẻm 68 Quốc Hương",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8048,
      "lng": 106.7325
    },
    {
      "name": "Hẻm 42 Xuân Thủy",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8032,
      "lng": 106.7368
    },
    {
      "name": "Hẻm 12 Nguyễn Văn Hưởng",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8125,
      "lng": 106.7312
    },
    {
      "name": "Hẻm 120 Trần Não",
      "loc": "An Khánh, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.7925,
      "lng": 106.7385
    },
    {
      "name": "Hẻm Lương Định Của",
      "loc": "An Phú, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7865,
      "lng": 106.7345
    },
    {
      "name": "Hẻm 86 Trần Quang Khải",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7915,
      "lng": 106.6912
    },
    {
      "name": "Hẻm 38 Đặng Dung",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7935,
      "lng": 106.6895
    },
    {
      "name": "Hẻm 339 Lê Văn Sỹ",
      "loc": "Phường 13, Quận 3",
      "dist": "Quận 1",
      "lat": 10.7895,
      "lng": 106.6785
    },
    {
      "name": "Hẻm 458 Cách Mạng Tháng 8",
      "loc": "Phường 11, Quận 3",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.6715
    },
    {
      "name": "Hẻm 184 Nguyễn Xí",
      "loc": "Phường 26, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8145,
      "lng": 106.7085
    },
    {
      "name": "Hẻm 106 Hoàng Hoa Thám",
      "loc": "Phường 7, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8065,
      "lng": 106.6955
    },
    {
      "name": "Hẻm 48 Điện Biên Phủ",
      "loc": "Phường 15, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7985,
      "lng": 106.7085
    },
    {
      "name": "Khu Nam Long",
      "loc": "Trần Trọng Cung, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7425,
      "lng": 106.7315
    },
    {
      "name": "Hẻm 793 Trần Xuân Soạn",
      "loc": "Tân Hưng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7515,
      "lng": 106.7065
    }
  ],
  "can_ho": [
    {
      "name": "The Metropole Thủ Thiêm",
      "loc": "Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7715,
      "lng": 106.7165
    },
    {
      "name": "Empire City",
      "loc": "KĐT Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7685,
      "lng": 106.7195
    },
    {
      "name": "Grand Marina Saigon",
      "loc": "Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.7085
    },
    {
      "name": "Vinhomes Golden River",
      "loc": "Ba Son, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7835,
      "lng": 106.7075
    },
    {
      "name": "Vinhomes Central Park",
      "loc": "208 Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.795,
      "lng": 106.7218
    },
    {
      "name": "Sunwah Pearl",
      "loc": "Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7915,
      "lng": 106.7185
    },
    {
      "name": "Saigon Pearl",
      "loc": "92 Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7885,
      "lng": 106.7195
    },
    {
      "name": "Masteri Thảo Điền",
      "loc": "159 Xa Lộ Hà Nội, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8015,
      "lng": 106.7415
    },
    {
      "name": "Masteri An Phú",
      "loc": "179 Xa Lộ Hà Nội, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8035,
      "lng": 106.7435
    },
    {
      "name": "Thảo Điền Green",
      "loc": "Nguyễn Văn Hưởng, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8135,
      "lng": 106.7305
    },
    {
      "name": "The Marq",
      "loc": "29B Nguyễn Đình Chiểu, Đa Kao, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7845,
      "lng": 106.6965
    },
    {
      "name": "The River Thủ Thiêm",
      "loc": "Đại lộ Vòng Cung, Thủ Thiêm",
      "dist": "Thủ Thiêm",
      "lat": 10.7765,
      "lng": 106.7155
    },
    {
      "name": "Midtown Phú Mỹ Hưng",
      "loc": "Nguyễn Lương Bằng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7245,
      "lng": 106.7225
    },
    {
      "name": "The Antonia Phú Mỹ Hưng",
      "loc": "Nguyễn Lương Bằng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7225,
      "lng": 106.7215
    }
  ],
  "villa": [
    {
      "name": "Holm Residences Thảo Điền",
      "loc": "Nguyễn Văn Hưởng, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8125,
      "lng": 106.7312
    },
    {
      "name": "Compound Fideco Thảo Điền",
      "loc": "14 Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8025,
      "lng": 106.7315
    },
    {
      "name": "King Crown Village Thảo Điền",
      "loc": "Nguyễn Văn Hưởng, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8055,
      "lng": 106.7355
    },
    {
      "name": "Biệt thự Riviera An Phú",
      "loc": "Giang Văn Minh, An Phú",
      "dist": "Thảo Điền",
      "lat": 10.8085,
      "lng": 106.7455
    },
    {
      "name": "Saroma Villa Sala",
      "loc": "KĐT Sala, Thủ Thiêm",
      "dist": "Thủ Thiêm",
      "lat": 10.7665,
      "lng": 106.7285
    },
    {
      "name": "Lâu đài Chateau Phú Mỹ Hưng",
      "loc": "Nguyễn Lương Bằng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7185,
      "lng": 106.7235
    },
    {
      "name": "Biệt thự Mỹ Gia Phú Mỹ Hưng",
      "loc": "Nguyễn Lương Bằng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7265,
      "lng": 106.7165
    },
    {
      "name": "Biệt thự Nam Viên Phú Mỹ Hưng",
      "loc": "Tân Phú, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7215,
      "lng": 106.7255
    },
    {
      "name": "Khu Biệt thự Lan Anh Thủ Thiêm",
      "loc": "Đường Số 45, Thủ Thiêm",
      "dist": "Thủ Thiêm",
      "lat": 10.7745,
      "lng": 106.7125
    },
    {
      "name": "The Rivus Elie Saab",
      "loc": "Phước Thiện, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.8425,
      "lng": 106.8485
    },
    {
      "name": "Khu Biệt thự Eden Thảo Điền",
      "loc": "Nguyễn Văn Hưởng, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8095,
      "lng": 106.7285
    },
    {
      "name": "Biệt thự Saigon Pearl",
      "loc": "Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7875,
      "lng": 106.7185
    },
    {
      "name": "Vinhomes Central Park The Villas",
      "loc": "Bình Thạnh, TP.HCM",
      "dist": "Bình Thạnh",
      "lat": 10.7935,
      "lng": 106.7225
    },
    {
      "name": "Khu Biệt thự Ngân Long",
      "loc": "Nguyễn Hữu Thọ, Nhà Bè",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7125,
      "lng": 106.7085
    }
  ],
  "mat_pho": [
    {
      "name": "Mặt tiền Hai Bà Trưng",
      "loc": "Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.6995
    },
    {
      "name": "Mặt tiền Nguyễn Thị Minh Khai",
      "loc": "Đa Kao, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7855,
      "lng": 106.6985
    },
    {
      "name": "Mặt tiền Lý Tự Trọng",
      "loc": "Bến Thành, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7745,
      "lng": 106.6975
    },
    {
      "name": "Mặt tiền Lê Thánh Tôn",
      "loc": "Bến Thành, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7725,
      "lng": 106.6975
    },
    {
      "name": "Mặt tiền Nam Kỳ Khởi Nghĩa",
      "loc": "Phường 7, Quận 3",
      "dist": "Quận 1",
      "lat": 10.7852,
      "lng": 106.6872
    },
    {
      "name": "Mặt tiền Lê Văn Sỹ",
      "loc": "Phường 14, Quận 3",
      "dist": "Quận 1",
      "lat": 10.7895,
      "lng": 106.6785
    },
    {
      "name": "Mặt tiền Trần Quang Khải",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7915,
      "lng": 106.6912
    },
    {
      "name": "Mặt tiền Nguyễn Gia Trí",
      "loc": "Phường 25, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8025,
      "lng": 106.7145
    },
    {
      "name": "Mặt tiền Xô Viết Nghệ Tĩnh",
      "loc": "Phường 21, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8015,
      "lng": 106.7115
    },
    {
      "name": "Mặt tiền Bạch Đằng",
      "loc": "Phường 24, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8055,
      "lng": 106.7025
    },
    {
      "name": "Mặt tiền Xuân Thủy",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8032,
      "lng": 106.7368
    },
    {
      "name": "Mặt tiền Trần Não",
      "loc": "An Khánh, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.7925,
      "lng": 106.7385
    },
    {
      "name": "Mặt tiền Nguyễn Thị Thập",
      "loc": "Tân Phong, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7385,
      "lng": 106.7185
    },
    {
      "name": "Mặt tiền Nguyễn Đức Cảnh",
      "loc": "Tân Phong, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7255,
      "lng": 106.7085
    }
  ],
  "shophouse": [
    {
      "name": "Shophouse KĐT Sala",
      "loc": "Mai Chí Thọ, Thủ Thiêm",
      "dist": "Thủ Thiêm",
      "lat": 10.7685,
      "lng": 106.7265
    },
    {
      "name": "The Global City SOHO",
      "loc": "An Phú, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7965,
      "lng": 106.7665
    },
    {
      "name": "Shophouse The Metropole Galleria",
      "loc": "KĐT Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7715,
      "lng": 106.7165
    },
    {
      "name": "Shophouse Sunwah Pearl",
      "loc": "Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7915,
      "lng": 106.7185
    },
    {
      "name": "Shophouse Vinhomes Central Park",
      "loc": "208 Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.795,
      "lng": 106.7218
    },
    {
      "name": "Shophouse Masteri Thảo Điền",
      "loc": "Xa Lộ Hà Nội, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8015,
      "lng": 106.7415
    },
    {
      "name": "Shophouse The River Thủ Thiêm",
      "loc": "Đại lộ Vòng Cung, Thủ Thiêm",
      "dist": "Thủ Thiêm",
      "lat": 10.7765,
      "lng": 106.7155
    },
    {
      "name": "Shophouse Empire City",
      "loc": "Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7685,
      "lng": 106.7195
    },
    {
      "name": "Shophouse Midtown Phú Mỹ Hưng",
      "loc": "Nguyễn Lương Bằng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7245,
      "lng": 106.7225
    },
    {
      "name": "Shophouse Grand Marina Saigon",
      "loc": "Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.7085
    },
    {
      "name": "Shophouse Scenic Valley",
      "loc": "Tân Phú, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7285,
      "lng": 106.7145
    },
    {
      "name": "Shophouse Star Hill",
      "loc": "Tân Phú, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7295,
      "lng": 106.7215
    },
    {
      "name": "Shophouse Masteri An Phú",
      "loc": "Xa Lộ Hà Nội, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8035,
      "lng": 106.7435
    },
    {
      "name": "Shophouse Thảo Điền Green",
      "loc": "Nguyễn Văn Hưởng, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8135,
      "lng": 106.7305
    }
  ],
  "chdv": [
    {
      "name": "CHDV Hẻm 68 Quốc Hương",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8048,
      "lng": 106.7325
    },
    {
      "name": "CHDV Đường Xuân Thủy",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8032,
      "lng": 106.7368
    },
    {
      "name": "CHDV Đường Nguyễn Văn Hưởng",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8125,
      "lng": 106.7312
    },
    {
      "name": "CHDV Đường Trần Não",
      "loc": "An Khánh, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.7925,
      "lng": 106.7385
    },
    {
      "name": "CHDV Đường Trần Quang Khải",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7915,
      "lng": 106.6912
    },
    {
      "name": "CHDV Đường Đặng Dung",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7935,
      "lng": 106.6895
    },
    {
      "name": "CHDV Đường Hai Bà Trưng",
      "loc": "Tân Định, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.6995
    },
    {
      "name": "CHDV Đường Lê Văn Sỹ",
      "loc": "Phường 14, Quận 3",
      "dist": "Quận 1",
      "lat": 10.7895,
      "lng": 106.6785
    },
    {
      "name": "CHDV Đường Nguyễn Gia Trí",
      "loc": "Phường 25, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8025,
      "lng": 106.7145
    },
    {
      "name": "CHDV Đường Hoàng Hoa Thám",
      "loc": "Phường 7, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.8065,
      "lng": 106.6955
    },
    {
      "name": "CHDV Đường Phan Xích Long",
      "loc": "Phường 2, Phú Nhuận",
      "dist": "Bình Thạnh",
      "lat": 10.7965,
      "lng": 106.6895
    },
    {
      "name": "CHDV Đường Điện Biên Phủ",
      "loc": "Phường 15, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7985,
      "lng": 106.7085
    },
    {
      "name": "CHDV Khu Nam Long",
      "loc": "Trần Trọng Cung, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7425,
      "lng": 106.7315
    },
    {
      "name": "CHDV Đường Lê Văn Lương",
      "loc": "Tân Hưng, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7355,
      "lng": 106.7045
    }
  ],
  "dat_nen": [
    {
      "name": "Quỹ đất Thạnh Mỹ Lợi",
      "loc": "Thạnh Mỹ Lợi, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7585,
      "lng": 106.7545
    },
    {
      "name": "Đất nền Nam Rạch Chiếc",
      "loc": "An Phú, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7945,
      "lng": 106.7625
    },
    {
      "name": "Quỹ đất An Phú",
      "loc": "An Phú, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7985,
      "lng": 106.7485
    },
    {
      "name": "Quỹ đất An Khánh",
      "loc": "An Khánh, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7935,
      "lng": 106.7425
    },
    {
      "name": "Đất nền Thảo Điền Riverview",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8115,
      "lng": 106.7315
    },
    {
      "name": "Quỹ đất Nguyễn Văn Hưởng",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8145,
      "lng": 106.7295
    },
    {
      "name": "Đất biệt thự Thảo Điền",
      "loc": "Thảo Điền, TP. Thủ Đức",
      "dist": "Thảo Điền",
      "lat": 10.8065,
      "lng": 106.7335
    },
    {
      "name": "Quỹ đất KDC Phú Nhuận Q2",
      "loc": "Thạnh Mỹ Lợi, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7625,
      "lng": 106.7585
    },
    {
      "name": "Đất nền Sadeco Tân Phong",
      "loc": "Tân Phong, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7365,
      "lng": 106.7115
    },
    {
      "name": "Đất nền KDC Ven Sông Sadeco",
      "loc": "Tân Phong, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7395,
      "lng": 106.7085
    },
    {
      "name": "Đất biệt thự Chateau Phú Mỹ Hưng",
      "loc": "Tân Phú, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7185,
      "lng": 106.7235
    },
    {
      "name": "Quỹ đất Nguyễn Hữu Thọ Nhà Bè",
      "loc": "Phước Kiển, Nhà Bè",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7125,
      "lng": 106.7105
    },
    {
      "name": "Đất nền KDC Tân Quy Đông",
      "loc": "Tân Quy, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7445,
      "lng": 106.7075
    },
    {
      "name": "Đất mặt tiền Trần Trọng Cung",
      "loc": "Tân Thuận Đông, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7425,
      "lng": 106.7315
    }
  ],
  "kho_xuong": [
    {
      "name": "Kho xưởng KCN Cát Lái Cụm A",
      "loc": "Thạnh Mỹ Lợi, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7645,
      "lng": 106.7865
    },
    {
      "name": "Kho xưởng KCN Cát Lái Cụm B",
      "loc": "Cát Lái, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7685,
      "lng": 106.7925
    },
    {
      "name": "Logistics Park Cát Lái",
      "loc": "Thạnh Mỹ Lợi, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7615,
      "lng": 106.7815
    },
    {
      "name": "Nhà xưởng KCN Hiệp Phước GĐ 1",
      "loc": "Hiệp Phước, Nhà Bè",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.6355,
      "lng": 106.7565
    },
    {
      "name": "Nhà xưởng KCN Hiệp Phước GĐ 2",
      "loc": "Hiệp Phước, Nhà Bè",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.6285,
      "lng": 106.7615
    },
    {
      "name": "Kho ngoại quan Cảng Hiệp Phước",
      "loc": "Hiệp Phước, Nhà Bè",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.6425,
      "lng": 106.7645
    },
    {
      "name": "Kho logistics Nguyễn Văn Linh",
      "loc": "Bình Hưng, Bình Chánh",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7315,
      "lng": 106.6985
    },
    {
      "name": "Kho xưởng KCN Tân Tạo",
      "loc": "Tân Tạo, Bình Tân",
      "dist": "Khác",
      "lat": 10.7485,
      "lng": 106.5825
    },
    {
      "name": "Nhà xưởng KCN Vĩnh Lộc",
      "loc": "Bình Hưng Hòa B, Bình Tân",
      "dist": "Khác",
      "lat": 10.8125,
      "lng": 106.5685
    },
    {
      "name": "Kho xưởng KCN Tân Bình",
      "loc": "Tây Thạnh, Tân Phú",
      "dist": "Khác",
      "lat": 10.8165,
      "lng": 106.6215
    },
    {
      "name": "Kho logistics Xa Lộ Hà Nội",
      "loc": "Linh Trung, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.8355,
      "lng": 106.7785
    },
    {
      "name": "Kho lạnh KCN Cát Lái",
      "loc": "Cát Lái, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7665,
      "lng": 106.7885
    },
    {
      "name": "Nhà xưởng công nghệ cao SHTP",
      "loc": "Tăng Nhơn Phú B, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.8525,
      "lng": 106.7915
    },
    {
      "name": "Kho hàng trung chuyển Linh Trung",
      "loc": "Linh Trung, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.8645,
      "lng": 106.7725
    }
  ],
  "van_phong": [
    {
      "name": "The Hallmark Thủ Thiêm",
      "loc": "Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7735,
      "lng": 106.716
    },
    {
      "name": "The OpusK Tower Thủ Thiêm",
      "loc": "KĐT Thủ Thiêm, TP. Thủ Đức",
      "dist": "Thủ Thiêm",
      "lat": 10.7725,
      "lng": 106.7175
    },
    {
      "name": "The Nexus Tower Tôn Đức Thắng",
      "loc": "Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7765,
      "lng": 106.7065
    },
    {
      "name": "Saigon Centre Tower 2",
      "loc": "Lê Lợi, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7735,
      "lng": 106.7015
    },
    {
      "name": "Vietcombank Tower Mê Linh",
      "loc": "Công Trường Mê Linh, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7745,
      "lng": 106.7055
    },
    {
      "name": "Bitexco Financial Tower",
      "loc": "Hải Triều, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7715,
      "lng": 106.7045
    },
    {
      "name": "Deutsches Haus Lê Duẩn",
      "loc": "33 Lê Duẩn, Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7815,
      "lng": 106.7015
    },
    {
      "name": "mPlaza Saigon Lê Duẩn",
      "loc": "39 Lê Duẩn, Bến Nghé, Quận 1",
      "dist": "Quận 1",
      "lat": 10.7825,
      "lng": 106.7005
    },
    {
      "name": "Landmark 81 Tower",
      "loc": "Vinhomes Central Park, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.795,
      "lng": 106.7218
    },
    {
      "name": "Sunwah Pearl Office",
      "loc": "Nguyễn Hữu Cảnh, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7915,
      "lng": 106.7185
    },
    {
      "name": "Thảo Điền Pearl Tower",
      "loc": "Quốc Hương, Thảo Điền",
      "dist": "Thảo Điền",
      "lat": 10.8015,
      "lng": 106.7355
    },
    {
      "name": "Crescent Plaza Phú Mỹ Hưng",
      "loc": "Tôn Dật Tiên, Tân Phú, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7285,
      "lng": 106.7195
    },
    {
      "name": "Mapletree Business Centre",
      "loc": "Nguyễn Văn Linh, Tân Phong, Quận 7",
      "dist": "Phú Mỹ Hưng",
      "lat": 10.7295,
      "lng": 106.7175
    },
    {
      "name": "CII Tower Điện Biên Phủ",
      "loc": "152 Điện Biên Phủ, Bình Thạnh",
      "dist": "Bình Thạnh",
      "lat": 10.7985,
      "lng": 106.7115
    }
  ],
  "nghi_duong": [
    {
      "name": "Ixora Hồ Tràm by Fusion",
      "loc": "Hồ Tràm, Xuyên Mộc, BR-VT",
      "dist": "Khác",
      "lat": 10.4715,
      "lng": 107.4585
    },
    {
      "name": "Melia Hồ Tràm Beach Resort",
      "loc": "Hồ Tràm, Xuyên Mộc, BR-VT",
      "dist": "Khác",
      "lat": 10.4685,
      "lng": 107.4525
    },
    {
      "name": "The Maris Vũng Tàu",
      "loc": "Đường 3/2, Phường 10, TP. Vũng Tàu",
      "dist": "Khác",
      "lat": 10.3725,
      "lng": 107.1125
    },
    {
      "name": "Grand World Phú Quốc",
      "loc": "Gành Dầu, Bãi Dài, TP. Phú Quốc",
      "dist": "Khác",
      "lat": 10.3245,
      "lng": 103.8565
    },
    {
      "name": "Premier Residences Phú Quốc",
      "loc": "Bãi Khem, An Thới, Phú Quốc",
      "dist": "Khác",
      "lat": 10.0245,
      "lng": 104.0165
    },
    {
      "name": "InterContinental Phú Quốc",
      "loc": "Bãi Trường, Dương Tơ, Phú Quốc",
      "dist": "Khác",
      "lat": 10.0825,
      "lng": 103.9865
    },
    {
      "name": "Regent Phú Quốc",
      "loc": "Bãi Trường, Dương Tơ, Phú Quốc",
      "dist": "Khác",
      "lat": 10.0815,
      "lng": 103.9845
    },
    {
      "name": "Flamingo Hải Tiến",
      "loc": "Hoằng Hóa, Thanh Hóa",
      "dist": "Khác",
      "lat": 19.8925,
      "lng": 105.9425
    },
    {
      "name": "Sun Marina Town Hạ Long",
      "loc": "Bãi Cháy, TP. Hạ Long",
      "dist": "Khác",
      "lat": 20.9515,
      "lng": 107.0545
    },
    {
      "name": "Đồi thông Đà Lạt Phường 10",
      "loc": "Đường Khởi Nghĩa Bắc Sơn, Đà Lạt",
      "dist": "Khác",
      "lat": 11.9405,
      "lng": 108.4585
    },
    {
      "name": "Khu nghỉ dưỡng Tuyền Lâm Đà Lạt",
      "loc": "Hồ Tuyền Lâm, Phường 4, Đà Lạt",
      "dist": "Khác",
      "lat": 11.8925,
      "lng": 108.4285
    },
    {
      "name": "Farmstay Bảo Lộc Đam B’ri",
      "loc": "Xã Đam B’ri, TP. Bảo Lộc, Lâm Đồng",
      "dist": "Khác",
      "lat": 11.5355,
      "lng": 107.8125
    },
    {
      "name": "Eco-Lodge Hòa Bình",
      "loc": "Huyện Lương Sơn, Hòa Bình",
      "dist": "Khác",
      "lat": 20.6845,
      "lng": 105.3425
    },
    {
      "name": "Vườn sinh thái Long Khánh",
      "loc": "TP. Long Khánh, Đồng Nai",
      "dist": "Khác",
      "lat": 10.9245,
      "lng": 107.2415
    }
  ]
};

  const CATEGORY_PROJECT_MAPPING = {
  "ban-can-ho-chung-cu": "can_ho",
  "ban-chung-cu-mini-can-ho-dich-vu": "chdv",
  "ban-nha-rieng": "nha_rieng",
  "ban-nha-biet-thu-lien-ke": "villa",
  "ban-nha-mat-pho": "mat_pho",
  "ban-shophouse-nha-pho-thuong-mai": "shophouse",
  "ban-dat-nen-du-an": "dat_nen",
  "ban-dat": "dat_nen",
  "ban-trang-trai-khu-nghi-duong": "nghi_duong",
  "ban-condotel": "nghi_duong",
  "ban-kho-nha-xuong": "kho_xuong",
  "ban-loai-bat-dong-san-khac": "van_phong",
  "cho-thue-can-ho-chung-cu": "can_ho",
  "cho-thue-nha-rieng": "nha_rieng",
  "cho-thue-nha-biet-thu-lien-ke": "villa",
  "cho-thue-nha-mat-pho": "mat_pho",
  "cho-thue-shophouse-nha-pho-thuong-mai": "shophouse",
  "cho-thue-van-phong": "van_phong",
  "du-an-f1": "can_ho",
  "can-ho-hang-sang": "can_ho",
  "biet-thu-compound": "villa",
  "gio-hang-doc-quyen": "can_ho"
};

  const CATEGORY_CONFIGS = [
    // --- NHÓM NHÀ ĐẤT BÁN (12 MỤC) ---
    {
      slug: 'ban-can-ho-chung-cu',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán căn hộ chung cư',
      desc: 'Tuyển tập căn hộ cao cấp, căn hộ hạng sang view sông Sài Gòn và trung tâm thành phố với pháp lý sổ hồng minh bạch.',
      photoSet: 'apartment',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Căn hộ góc view sông', 'Căn hộ Duplex tầng cao', 'Căn hộ hạng sang', 'Căn hộ Sky View', 'Căn hộ ban công rộng', 'Căn hộ full nội thất Ý', 'Penthouse mini'],
      projects: [
        { name: 'The Metropole Thủ Thiêm', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Empire City', loc: 'KĐT Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Grand Marina Saigon', loc: 'Bến Nghé, Quận 1', dist: 'Quận 1' },
        { name: 'Vinhomes Golden River', loc: 'Ba Son, Quận 1', dist: 'Quận 1' },
        { name: 'Masteri Thảo Điền', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'The River Thủ Thiêm', loc: 'Đại lộ Vòng Cung, Thủ Thiêm', dist: 'Thủ Thiêm' },
        { name: 'Midtown Phú Mỹ Hưng', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [6.2, 28.5],
      areaRange: [72, 185],
      specsPool: ['2 PN · 2 WC', '3 PN · 2 WC', '3 PN · 3 WC', '4 PN · 3 WC']
    },
    {
      slug: 'ban-chung-cu-mini-can-ho-dich-vu',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán chung cư mini, căn hộ dịch vụ',
      desc: 'Tòa nhà căn hộ dịch vụ dòng tiền ổn định, tỷ lệ lấp đầy trên 95%, đầy đủ hệ thống PCCC và giấy phép kinh doanh.',
      photoSet: 'chdv',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Tòa CHDV 7 tầng thang máy', 'Tòa nhà căn hộ dịch vụ cao cấp', 'Chung cư mini dòng tiền 14 phòng', 'Tòa CHDV chuẩn khách sạn', 'Building căn hộ cho người nước ngoài thuê'],
      projects: [
        { name: 'Khu Thảo Điền', loc: 'Đường Xuân Thủy, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'Khu Tân Định', loc: 'Hai Bà Trưng, Quận 1', dist: 'Quận 1' },
        { name: 'Khu Phan Xích Long', loc: 'Phường 2, Phú Nhuận', dist: 'Bình Thạnh' },
        { name: 'Khu Nguyễn Văn Hưởng', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Khu Phú Mỹ Hưng', loc: 'Hưng Gia, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [12.5, 42.0],
      areaRange: [110, 320],
      specsPool: ['12 Phòng · Thang máy', '18 Phòng · PCCC chuẩn', '24 Phòng · Dòng tiền 180tr/th', '16 Studio · Full nội thất']
    },
    {
      slug: 'ban-nha-rieng',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán nhà riêng',
      desc: 'Nhà phố hẻm xe hơi an ninh, khu dân trí cao trung tâm TP.HCM, kết cấu 4–5 tầng hiện đại sẵn sàng dọn vào ở ngay.',
      photoSet: 'townhouse',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Nhà riêng hẻm xe hơi 8m', 'Nhà phố 4 tầng thiết kế hiện đại', 'Nhà riêng khu compound yên tĩnh', 'Nhà hẻm nhựa thông thoáng', 'Nhà mới xây 1 trệt 3 lầu'],
      projects: [
        { name: 'Đường Trần Quang Khải', loc: 'Tân Định, Quận 1', dist: 'Quận 1' },
        { name: 'Đường Lê Văn Sỹ', loc: 'Phường 14, Quận 3', dist: 'Quận 1' },
        { name: 'Đường Nguyễn Gia Trí', loc: 'Phường 25, Bình Thạnh', dist: 'Bình Thạnh' },
        { name: 'Đường Quốc Hương', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Khu Nam Long', loc: 'Tân Thuận Đông, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [7.8, 22.0],
      areaRange: [64, 145],
      specsPool: ['4 PN · 5 WC', '3 PN · 4 WC', '5 PN · Sân thượng', '4 PN · Gara ô tô']
    },
    {
      slug: 'ban-nha-biet-thu-lien-ke',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán nhà biệt thự, liền kề',
      desc: 'Biệt thự đơn lập, song lập ven sông và dinh thự compound an ninh 24/7 tại các khu đô thị thượng lưu bậc nhất.',
      photoSet: 'villa',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Biệt thự đơn lập sân vườn', 'Dinh thự ven sông hồ bơi riêng', 'Biệt thự song lập kiến trúc Âu', 'Biệt thự compound an ninh 24/7', 'Biệt thự góc 2 mặt tiền'],
      projects: [
        { name: 'Holm Residences Thảo Điền', loc: 'Nguyễn Văn Hưởng, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'Lâu đài Chateau Phú Mỹ Hưng', loc: 'Nguyễn Lương Bằng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Saroma Villa Sala', loc: 'KĐT Sala, Thủ Thiêm', dist: 'Thủ Thiêm' },
        { name: 'The Rivus Elie Saab', loc: 'Phước Thiện, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Vinhomes Central Park Villa', loc: 'Tân Cảng, Bình Thạnh', dist: 'Bình Thạnh' }
      ],
      priceRange: [48.0, 210.0],
      areaRange: [260, 680],
      specsPool: ['5 PN · Hồ bơi riêng', '4 PN · Sân vườn 200m²', '6 PN · Thang máy', '5 PN · Bến du thuyền']
    },
    {
      slug: 'ban-nha-mat-pho',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán nhà mặt phố',
      desc: 'Nhà mặt tiền các trục đường thương mại sầm uất Quận 1, Quận 3, Thảo Điền, giá trị khai thác cho thuê và tăng giá bền vững.',
      photoSet: 'matpho',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Nhà mặt tiền kinh doanh sầm uất', 'Nhà mặt phố vỉa hè rộng 6m', 'Tòa nhà mặt tiền góc 2 mặt thoáng', 'Nhà mặt phố đang có HĐ thuê dài hạn', 'Nhà mặt tiền trung tâm tài chính'],
      projects: [
        { name: 'Mặt tiền Hai Bà Trưng', loc: 'Bến Nghé, Quận 1', dist: 'Quận 1' },
        { name: 'Mặt tiền Xuân Thủy', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Mặt tiền Nguyễn Thị Minh Khai', loc: 'Đa Kao, Quận 1', dist: 'Quận 1' },
        { name: 'Mặt tiền Nguyễn Văn Linh', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Mặt tiền Điện Biên Phủ', loc: 'Phường 22, Bình Thạnh', dist: 'Bình Thạnh' }
      ],
      priceRange: [28.0, 135.0],
      areaRange: [95, 280],
      specsPool: ['Ngang 6m · 5 Tầng', 'Ngang 8m · Thang máy', 'HĐ thuê 150tr/th', '2 Mặt tiền · 6 Tầng']
    },
    {
      slug: 'ban-shophouse-nha-pho-thuong-mai',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán shophouse, nhà phố thương mại',
      desc: 'Shophouse khối đế và nhà phố thương mại tại các đại đô thị sầm uất, thuận tiện mở showroom, ngân hàng, F&B cao cấp.',
      photoSet: 'shophouse',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Shophouse trục đường chính', 'Nhà phố thương mại SOHO', 'Shophouse khối đế 2 tầng', 'Shophouse góc công viên nhạc nước', 'Shophouse mặt tiền đại lộ'],
      projects: [
        { name: 'The Global City SOHO', loc: 'An Phú, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'KĐT Sala Nguyễn Cơ Thạch', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'The Metropole Galleria', loc: 'KĐT Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Midtown Sakura Park', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Vinhomes Grand Park Manhattan', loc: 'Long Thạnh Mỹ, TP. Thủ Đức', dist: 'Khác' }
      ],
      priceRange: [18.5, 85.0],
      areaRange: [105, 340],
      specsPool: ['1 Trệt 4 Lầu · Thang máy', '2 Mặt tiền · 180m² sàn', 'Đang cho thuê 110tr/th', 'Mặt tiền đại lộ 30m']
    },
    {
      slug: 'ban-dat-nen-du-an',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán đất nền dự án',
      desc: 'Quỹ đất nền biệt thự và nhà phố quy hoạch đồng bộ 1/500, hạ tầng điện âm hoàn chỉnh, sổ đỏ riêng từng nền.',
      photoSet: 'land',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Lô đất biệt thự ven sông', 'Đất nền góc 2 mặt tiền đường 20m', 'Đất nền khu dân cư cao cấp', 'Lô đất xây dựng tự do sổ đỏ riêng', 'Đất nền trục chính công viên'],
      projects: [
        { name: 'KDC Thạnh Mỹ Lợi', loc: 'Thạnh Mỹ Lợi, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'KDC Nam Rạch Chiếc', loc: 'An Phú, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'KDC Thảo Điền Riverview', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'KDC Phú Mỹ Vạn Phát Hưng', loc: 'Phú Mỹ, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'KĐT Waterpoint', loc: 'Bến Lức, Long An', dist: 'Khác' }
      ],
      priceRange: [9.5, 45.0],
      areaRange: [120, 420],
      specsPool: ['Sổ đỏ riêng · Đường 16m', 'Lô góc · Ngang 12m', 'Xây 1 trệt 3 lầu', 'View công viên sông']
    },
    {
      slug: 'ban-dat',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán đất',
      desc: 'Quỹ đất thổ cư diện tích lớn, đất mặt tiền đường lớn phù hợp xây biệt thự vườn, tòa văn phòng hoặc đầu tư dài hạn.',
      photoSet: 'land',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Đất thổ cư mặt tiền đường nhựa', 'Quỹ đất lớn xây biệt thự vườn', 'Đất mặt tiền phù hợp xây building', 'Lô đất vuông vức hướng Đông Nam', 'Đất thổ cư 100% khu dân cư hiện hữu'],
      projects: [
        { name: 'Quỹ đất An Phú', loc: 'An Phú, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Quỹ đất Thảo Điền', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Quỹ đất Nhà Bè', loc: 'Nguyễn Hữu Thọ, Nhà Bè', dist: 'Phú Mỹ Hưng' },
        { name: 'Quỹ đất Long Phước', loc: 'Long Phước, TP. Thủ Đức', dist: 'Khác' },
        { name: 'Quỹ đất Bình Chánh', loc: 'Khu Trung Sơn, Bình Chánh', dist: 'Khác' }
      ],
      priceRange: [8.0, 65.0],
      areaRange: [150, 1200],
      specsPool: ['Thổ cư 100% · Sổ hồng', 'Mặt tiền 15m · Vuông vức', 'GPXD Hầm + 5 tầng', 'Giáp rạch thoáng mát']
    },
    {
      slug: 'ban-trang-trai-khu-nghi-duong',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán trang trại, khu nghỉ dưỡng',
      desc: 'Bất động sản nghỉ dưỡng sinh thái, farmstay, dinh thự đồi thông và resort ven biển sở hữu không gian thiên nhiên biệt lập.',
      photoSet: 'farmstay',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Khu nghỉ dưỡng sinh thái view hồ', 'Trang trại farmstay đồi chè xanh mát', 'Biệt thự nghỉ dưỡng ven biển Hồ Tràm', 'Homestay & Villa nghỉ dưỡng Đà Lạt', 'Khu sinh thái vườn cây ăn trái ven sông'],
      projects: [
        { name: 'Khu nghỉ dưỡng Hồ Tràm', loc: 'Xuyên Mộc, Bà Rịa - Vũng Tàu', dist: 'Khác' },
        { name: 'Đồi thông Đà Lạt', loc: 'Phường 10, TP. Đà Lạt', dist: 'Khác' },
        { name: 'Farmstay Bảo Lộc', loc: 'Đam B’ri, TP. Bảo Lộc', dist: 'Khác' },
        { name: 'Biệt thự đảo Phú Quốc', loc: 'An Thới, TP. Phú Quốc', dist: 'Khác' },
        { name: 'Sinh thái Long Phước', loc: 'Long Phước, TP. Thủ Đức', dist: 'Thủ Thiêm' }
      ],
      priceRange: [16.0, 95.0],
      areaRange: [850, 5000],
      specsPool: ['View hồ tự nhiên · 8 Bungalow', 'Sẵn hồ bơi vô cực', 'Vườn cây ăn trái · Bến thuyền', 'Full pháp lý nghỉ dưỡng']
    },
    {
      slug: 'ban-condotel',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán condotel',
      desc: 'Căn hộ khách sạn nghỉ dưỡng 5 sao vận hành bởi thương hiệu quốc tế tại các thủ phủ du lịch biển, cam kết lợi nhuận ổn định.',
      photoSet: 'condotel',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Condotel mặt biển 5 sao', 'Căn hộ du lịch vận hành Marriott', 'Sky Condotel tầm nhìn đại dương', 'Condotel 2 phòng ngủ full nội thất resort', 'Suite Condotel dòng tiền chia sẻ 85/15'],
      projects: [
        { name: 'Ixora Hồ Tràm by Fusion', loc: 'Hồ Tràm, Bà Rịa - Vũng Tàu', dist: 'Khác' },
        { name: 'The Maris Vũng Tàu', loc: 'Đường 3/2, TP. Vũng Tàu', dist: 'Khác' },
        { name: 'Grand World Phú Quốc', loc: 'Bãi Dài, TP. Phú Quốc', dist: 'Khác' },
        { name: 'Libera Nha Trang', loc: 'Bãi Tiên, TP. Nha Trang', dist: 'Khác' },
        { name: 'Aria Đà Nẵng Hotel & Resort', loc: 'Ngũ Hành Sơn, Đà Nẵng', dist: 'Khác' }
      ],
      priceRange: [2.8, 11.5],
      areaRange: [45, 115],
      specsPool: ['1 PN · View biển trực diện', '2 PN · Bàn giao chuẩn 5*', 'Cam kết thuê 8%/năm', 'Tặng 15 đêm nghỉ dưỡng']
    },
    {
      slug: 'ban-kho-nha-xuong',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán kho, nhà xưởng',
      desc: 'Kho bãi, nhà xưởng tiêu chuẩn công nghiệp cao, đường container 40ft ra vào 24/7, trạm biến áp riêng tại các KCN trọng điểm.',
      photoSet: 'warehouse',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Nhà xưởng KCN chuẩn PCCC tự động', 'Kho logistics trần cao 11m', 'Tổ hợp kho xưởng + văn phòng điều hành', 'Nhà xưởng mặt tiền đường container 24/7', 'Kho lạnh công nghiệp hiện đại'],
      projects: [
        { name: 'KCN Cát Lái', loc: 'Thạnh Mỹ Lợi, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'KCN Hiệp Phước', loc: 'Hiệp Phước, Nhà Bè', dist: 'Phú Mỹ Hưng' },
        { name: 'KCN VSIP 1 & 2', loc: 'Thuận An, Bình Dương', dist: 'Khác' },
        { name: 'KCN Long Hậu', loc: 'Cần Giuộc, Long An', dist: 'Khác' },
        { name: 'KCN Sóng Thần', loc: 'Dĩ An, Bình Dương', dist: 'Khác' }
      ],
      priceRange: [24.0, 140.0],
      areaRange: [1200, 6500],
      specsPool: ['Container 40ft · Trạm điện 560KVA', 'PCCC vách tường thẩm duyệt', 'Nền chịu tải 5 tấn/m²', 'Có sẵn văn phòng 300m²']
    },
    {
      slug: 'ban-loai-bat-dong-san-khac',
      group: 'ban',
      groupLabel: 'Nhà đất bán',
      title: 'Bán loại bất động sản khác',
      desc: 'Tòa nhà văn phòng nguyên căn, khách sạn boutique, mặt bằng kinh doanh độc bản dành cho các nhà đầu tư tổ chức và cá nhân.',
      photoSet: 'office',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Tòa nhà văn phòng 9 tầng hạng B+', 'Khách sạn Boutique 32 phòng đang vận hành', 'Tòa building 2 hầm 8 nổi trung tâm', 'Biệt thự văn phòng đại diện công ty', 'Tài sản thương mại dòng tiền ổn định'],
      projects: [
        { name: 'Tòa nhà Đa Kao', loc: 'Nguyễn Đình Chiểu, Quận 1', dist: 'Quận 1' },
        { name: 'Boutique Hotel Bến Thành', loc: 'Lê Thánh Tôn, Quận 1', dist: 'Quận 1' },
        { name: 'Office Building Hàng Xanh', loc: 'Xô Viết Nghệ Tĩnh, Bình Thạnh', dist: 'Bình Thạnh' },
        { name: 'Building Thảo Điền', loc: 'Xuân Thủy, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'Building Phú Mỹ Hưng', loc: 'Tân Phú, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [38.0, 240.0],
      areaRange: [220, 1800],
      specsPool: ['2 Hầm · 8 Tầng · 2 Thang máy', '32 Phòng · Doanh thu 450tr/th', 'Sổ hồng hoàn công chuẩn', 'Mặt tiền rộng 12m']
    },

    // --- NHÓM NHÀ ĐẤT CHO THUÊ (6 MỤC) ---
    {
      slug: 'cho-thue-can-ho-chung-cu',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê căn hộ chung cư',
      desc: 'Căn hộ hạng sang đầy đủ nội thất cao cấp sẵn sàng dọn vào ở ngay, phù hợp chuyên gia nước ngoài và gia đình thượng lưu.',
      photoSet: 'apartment',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê căn hộ full nội thất cao cấp', 'Cho thuê căn góc view sông thoáng mát', 'Cho thuê Duplex tầng cao sang trọng', 'Cho thuê căn hộ dịch vụ chuẩn 5 sao', 'Cho thuê căn hộ mới bàn giao 100%'],
      projects: [
        { name: 'The Metropole Thủ Thiêm', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Empire City Linden', loc: 'KĐT Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Vinhomes Golden River', loc: 'Ba Son, Quận 1', dist: 'Quận 1' },
        { name: 'Gateway Thảo Điền', loc: 'Lê Thước, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'The Peak Midtown', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [25, 95],
      areaRange: [68, 175],
      specsPool: ['2 PN · Full nội thất', '3 PN · View sông Q1', '1 PN · Tầng cao', '3 PN · Thang máy riêng']
    },
    {
      slug: 'cho-thue-nha-rieng',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê nhà riêng',
      desc: 'Nhà phố hẻm xe hơi yên tĩnh để ở, làm văn phòng đại diện hoặc studio sáng tạo tại các quận trung tâm.',
      photoSet: 'townhouse',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê nhà nguyên căn hẻm xe hơi', 'Cho thuê nhà phố 4 tầng làm văn phòng', 'Cho thuê nhà mới đẹp khu dân trí cao', 'Cho thuê nhà sân vườn thoáng mát', 'Cho thuê nhà nguyên căn có gara ô tô'],
      projects: [
        { name: 'Khu Tân Định', loc: 'Trần Quang Khải, Quận 1', dist: 'Quận 1' },
        { name: 'Khu Thảo Điền', loc: 'Nguyễn Văn Hưởng, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'Khu Phan Xích Long', loc: 'Hoa Phượng, Phú Nhuận', dist: 'Bình Thạnh' },
        { name: 'Khu Hưng Gia', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [22, 68],
      areaRange: [70, 160],
      specsPool: ['4 PN · Ở hoặc làm VP', '3 PN · Nội thất cơ bản', '4 PN · Sân để xe hơi', '5 Phòng · Thích hợp Studio']
    },
    {
      slug: 'cho-thue-nha-biet-thu-lien-ke',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê nhà biệt thự, liền kề',
      desc: 'Biệt thự sân vườn có hồ bơi riêng cho lãnh đạo cấp cao, chuyên gia đa quốc gia hoặc trụ sở công ty thượng lưu.',
      photoSet: 'villa',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê biệt thự hồ bơi riêng', 'Cho thuê biệt thự sân vườn compound', 'Cho thuê villa Thảo Điền yên tĩnh', 'Cho thuê biệt thự làm văn phòng đại diện', 'Cho thuê dinh thự ven sông full nội thất'],
      projects: [
        { name: 'Compound Fideco', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Khu An Phú An Khánh', loc: 'An Phú, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Mỹ Gia Phú Mỹ Hưng', loc: 'Nguyễn Lương Bằng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Saroma Villa Sala', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' }
      ],
      priceRange: [75, 220],
      areaRange: [250, 620],
      specsPool: ['4 PN · Hồ bơi · Sân vườn', '5 PN · Full nội thất châu Âu', '5 PN · Hợp làm trụ sở', '6 PN · Bảo vệ 24/7']
    },
    {
      slug: 'cho-thue-nha-mat-pho',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê nhà mặt phố',
      desc: 'Mặt bằng nhà phố vị trí đắc địa trung tâm cho thuê làm showroom, ngân hàng, phòng khám quốc tế và nhà hàng cao cấp.',
      photoSet: 'matpho',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê mặt tiền trục chính sầm uất', 'Cho thuê nhà mặt phố góc 2 mặt tiền', 'Cho thuê nhà nguyên căn mặt tiền 8m', 'Cho thuê mặt bằng showroom sang trọng', 'Cho thuê tòa nhà mặt phố có thang máy'],
      projects: [
        { name: 'Mặt tiền Lý Tự Trọng', loc: 'Bến Thành, Quận 1', dist: 'Quận 1' },
        { name: 'Mặt tiền Xuân Thủy', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Mặt tiền Nguyễn Thị Thập', loc: 'Tân Phong, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Mặt tiền Xô Viết Nghệ Tĩnh', loc: 'Phường 21, Bình Thạnh', dist: 'Bình Thạnh' }
      ],
      priceRange: [65, 280],
      areaRange: [110, 480],
      specsPool: ['Ngang 8m · Vỉa hè rộng', '1 Trệt 4 Lầu · Thang máy', 'HĐ dài hạn 5–10 năm', 'Phù hợp Flagship Store']
    },
    {
      slug: 'cho-thue-shophouse-nha-pho-thuong-mai',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê shophouse, nhà phố thương mại',
      desc: 'Shophouse khối đế chung cư cao cấp và khu đô thị mới đón trọn lượng cư dân thu nhập cao.',
      photoSet: 'shophouse',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê shophouse khối đế 2 tầng', 'Cho thuê shophouse trục chính Sala', 'Cho thuê shophouse mặt tiền công viên', 'Cho thuê shophouse góc 2 mặt thoáng', 'Cho thuê shophouse phù hợp Cafe/Spa'],
      projects: [
        { name: 'The Metropole Thủ Thiêm', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'KĐT Sala', loc: 'Mai Chí Thọ, Thủ Thiêm', dist: 'Thủ Thiêm' },
        { name: 'Vinhomes Central Park', loc: 'Bình Thạnh, TP.HCM', dist: 'Bình Thạnh' },
        { name: 'Midtown Phú Mỹ Hưng', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' }
      ],
      priceRange: [45, 165],
      areaRange: [115, 280],
      specsPool: ['Trệt + Lửng · Trần 6m', 'Mặt tiền kính cường lực', 'Sẵn điều hòa trung tâm', 'Khu dân cư đông đúc']
    },
    {
      slug: 'cho-thue-van-phong',
      group: 'thue',
      groupLabel: 'Nhà đất cho thuê',
      title: 'Cho thuê văn phòng',
      desc: 'Sàn văn phòng hạng A, B+ tiêu chuẩn quốc tế tại Quận 1, Thủ Thiêm và Phú Mỹ Hưng, linh hoạt diện tích từ 100m² đến nguyên sàn.',
      photoSet: 'office',
      isRent: true,
      unitPrice: 'triệu/tháng',
      prefixes: ['Cho thuê sàn văn phòng hạng A', 'Cho thuê văn phòng view sông Sài Gòn', 'Cho thuê văn phòng full nội thất làm việc ngay', 'Cho thuê nguyên sàn tòa building mới', 'Cho thuê văn phòng chuẩn xanh LEED'],
      projects: [
        { name: 'The Hallmark Thủ Thiêm', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'The Nexus Tôn Đức Thắng', loc: 'Bến Nghé, Quận 1', dist: 'Quận 1' },
        { name: 'Saigon Centre Tower 2', loc: 'Lê Lợi, Quận 1', dist: 'Quận 1' },
        { name: 'Phú Mỹ Hưng Tower', loc: 'Hoàng Văn Thái, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Pearl Plaza', loc: 'Điện Biên Phủ, Bình Thạnh', dist: 'Bình Thạnh' }
      ],
      priceRange: [55, 320],
      areaRange: [120, 850],
      specsPool: ['Hạng A · Trần 2.8m', 'Sẵn vách kính phòng họp', '4 Thang máy tốc độ cao', 'An ninh FaceID 24/7']
    },

    // --- NHÓM DỰ ÁN (4 MỤC) ---
    {
      slug: 'du-an-f1',
      group: 'du-an',
      groupLabel: 'Dự án',
      title: 'Dự án F1 mở bán',
      desc: 'Giỏ hàng đợt 1 trực tiếp từ Chủ đầu tư uy tín với chính sách chiết khấu thanh toán sớm và hỗ trợ lãi suất 0% tốt nhất thị trường.',
      photoSet: 'apartment',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Quỹ căn F1 đợt 1', 'Suất ưu tiên tầng đẹp', 'Căn hộ mở bán giai đoạn mới', 'Sản phẩm ký trực tiếp CĐT', 'Quỹ căn chính sách ân hạn gốc lãi'],
      projects: [
        { name: 'Eaton Park Gamuda Land', loc: 'Mai Chí Thọ, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'The OpusK Thủ Thiêm', loc: 'KĐT Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Masteri Grand View', loc: 'The Global City, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Phú Mỹ Hưng L’Arcade', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Lancaster Legacy', loc: 'Nguyễn Trãi, Quận 1', dist: 'Quận 1' }
      ],
      priceRange: [9.5, 48.0],
      areaRange: [82, 220],
      specsPool: ['Hỗ trợ LS 0% · 24 tháng', 'Chiết khấu đến 12%', 'Thanh toán 30% nhận nhà', 'Bàn giao chuẩn châu Âu']
    },
    {
      slug: 'can-ho-hang-sang',
      group: 'du-an',
      groupLabel: 'Dự án',
      title: 'Căn hộ hạng sang',
      desc: 'Bộ sưu tập bất động sản hàng hiệu (Branded Residences) và Penthouse kiệt tác kiến trúc dành riêng cho giới tinh hoa.',
      photoSet: 'apartment',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Branded Residence Marriott', 'Sky Villa hồ bơi chân mây', 'Penthouse thông tầng view 360°', 'Căn hộ sảnh thang máy riêng', 'Tư dinh trên không hạng sang'],
      projects: [
        { name: 'Grand Marina Saigon', loc: 'Tôn Đức Thắng, Quận 1', dist: 'Quận 1' },
        { name: 'The Ritz-Carlton Residences', loc: 'Bến Thành, Quận 1', dist: 'Quận 1' },
        { name: 'Empire City Cove Residences', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'The Metropole The Opera', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Define Capitaland', loc: 'Thạnh Mỹ Lợi, TP. Thủ Đức', dist: 'Thủ Thiêm' }
      ],
      priceRange: [22.0, 145.0],
      areaRange: [115, 420],
      specsPool: ['Thang máy riêng · 4 PN', 'Vận hành chuẩn 6 sao', 'Hồ bơi riêng trên không', 'Sở hữu lâu dài']
    },
    {
      slug: 'biet-thu-compound',
      group: 'du-an',
      groupLabel: 'Dự án',
      title: 'Biệt thự & Compound',
      desc: 'Quần thể dinh thự khép kín biệt lập bên sông, sở hữu công viên nội khu rộng lớn, bến du thuyền và hệ thống bảo vệ đa lớp.',
      photoSet: 'villa',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Dinh thự đảo biệt lập', 'Biệt thự ven sông bến du thuyền', 'Compound 28 căn giới hạn', 'Biệt thự sân vườn phong cách Resort', 'Dinh thự thiết kế Elie Saab'],
      projects: [
        { name: 'The Rivus Elie Saab', loc: 'Phước Thiện, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Holm Residences', loc: 'Thảo Điền, TP. Thủ Đức', dist: 'Thảo Điền' },
        { name: 'Saroma Villa Sala', loc: 'KĐT Sala, Thủ Thiêm', dist: 'Thủ Thiêm' },
        { name: 'Chateau Phú Mỹ Hưng', loc: 'Phú Mỹ Hưng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Lan Anh Village', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' }
      ],
      priceRange: [65.0, 260.0],
      areaRange: [290, 780],
      specsPool: ['Bến du thuyền riêng', 'Bảo vệ 3 lớp 24/7', 'Diện tích đất 500m²', 'Kiến trúc độc bản']
    },
    {
      slug: 'gio-hang-doc-quyen',
      group: 'du-an',
      groupLabel: 'Dự án',
      title: 'Giỏ hàng độc quyền',
      desc: 'Quỹ căn ngoại giao ký gửi kín và các suất chuyển nhượng giá tốt hơn thị trường 8–15%, chỉ phân phối riêng qua Asteria Private.',
      photoSet: 'villa',
      isRent: false,
      unitPrice: 'tỷ',
      prefixes: ['Suất ngoại giao kín', 'Căn góc hoa hậu độc quyền', 'Chuyển nhượng cắt lỗ thiện chí', 'Quỹ căn VIP chưa công bố', 'Sản phẩm giữ suất đặc biệt'],
      projects: [
        { name: 'The OpusK Thủ Thiêm', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' },
        { name: 'Thảo Điền Green', loc: 'Nguyễn Văn Hưởng, Thảo Điền', dist: 'Thảo Điền' },
        { name: 'The Marq Quận 1', loc: 'Nguyễn Đình Chiểu, Quận 1', dist: 'Quận 1' },
        { name: 'The Antonia Phú Mỹ Hưng', loc: 'Nguyễn Lương Bằng, Quận 7', dist: 'Phú Mỹ Hưng' },
        { name: 'Empire City Narra', loc: 'Thủ Thiêm, TP. Thủ Đức', dist: 'Thủ Thiêm' }
      ],
      priceRange: [14.0, 110.0],
      areaRange: [95, 380],
      specsPool: ['Giá tốt hơn thị trường 10%', 'Giao dịch bảo mật NDA', 'Sẵn sàng công chứng', 'View trực diện sông']
    }
  ];

  const REAL_PROJECT_COORDS = {
    // Thủ Thiêm / TP. Thủ Đức
    'The Metropole Thủ Thiêm': [10.7715, 106.7165],
    'Empire City': [10.7685, 106.7195],
    'Empire City Linden': [10.7685, 106.7195],
    'Empire City Cove Residences': [10.7685, 106.7195],
    'Empire City Narra': [10.7685, 106.7195],
    'The OpusK Thủ Thiêm': [10.7725, 106.7175],
    'The Hallmark Thủ Thiêm': [10.7735, 106.7160],
    'The Metropole Galleria': [10.7715, 106.7165],
    'KĐT Sala': [10.7685, 106.7265],
    'KĐT Sala Nguyễn Cơ Thạch': [10.7685, 106.7265],
    'Saroma Villa Sala': [10.7665, 106.7285],
    'Eaton Park Gamuda Land': [10.7915, 106.7585],
    'The Global City SOHO': [10.7965, 106.7665],
    'Masteri Grand View': [10.7965, 106.7665],
    'The Rivus Elie Saab': [10.8425, 106.8485],
    'KDC Thạnh Mỹ Lợi': [10.7585, 106.7545],
    'KDC Nam Rạch Chiếc': [10.7945, 106.7625],
    'Quỹ đất An Phú': [10.7985, 106.7485],
    'Khu An Phú An Khánh': [10.7985, 106.7455],
    'KCN Cát Lái': [10.7645, 106.7865],

    // Thảo Điền
    'Đường Quốc Hương': [10.8048, 106.7325],
    'Mặt tiền Xuân Thủy': [10.8032, 106.7368],
    'Khu Thảo Điền': [10.8055, 106.7345],
    'KDC Thảo Điền Riverview': [10.8115, 106.7315],
    'Quỹ đất Thảo Điền': [10.8085, 106.7335],
    'Holm Residences Thảo Điền': [10.8125, 106.7312],
    'Holm Residences': [10.8125, 106.7312],
    'Thảo Điền Green': [10.8135, 106.7305],
    'Compound Fideco': [10.8025, 106.7315],
    'Masteri Thảo Điền': [10.8015, 106.7415],

    // Quận 1 / Trung tâm
    'Grand Marina Saigon': [10.7825, 106.7085],
    'Vinhomes Golden River': [10.7835, 106.7075],
    'The Nexus Tôn Đức Thắng': [10.7765, 106.7065],
    'Saigon Centre Tower 2': [10.7735, 106.7015],
    'The Ritz-Carlton Residences': [10.7695, 106.6985],
    'The Marq Quận 1': [10.7845, 106.6965],
    'Đường Trần Quang Khải': [10.7915, 106.6912],
    'Khu Tân Định': [10.7905, 106.6925],
    'Mặt tiền Hai Bà Trưng': [10.7825, 106.6995],
    'Mặt tiền Nguyễn Thị Minh Khai': [10.7855, 106.6985],
    'Mặt tiền Lý Tự Trọng': [10.7745, 106.6975],
    'Tòa nhà Đa Kao': [10.7885, 106.6955],
    'Boutique Hotel Bến Thành': [10.7725, 106.6975],

    // Quận 3 & Phú Nhuận
    'Đường Lê Văn Sỹ': [10.7895, 106.6785],
    'Khu Phan Xích Long': [10.7965, 106.6895],

    // Bình Thạnh
    'Đường Nguyễn Gia Trí': [10.8025, 106.7145],
    'Vinhomes Central Park': [10.7950, 106.7218],
    'Office Building Hàng Xanh': [10.8015, 106.7115],

    // Quận 7 / Phú Mỹ Hưng / Nhà Bè
    'Khu Nam Long': [10.7425, 106.7315],
    'Lâu đài Chateau Phú Mỹ Hưng': [10.7185, 106.7235],
    'Mặt tiền Nguyễn Thị Thập': [10.7385, 106.7185],
    'The Antonia Phú Mỹ Hưng': [10.7225, 106.7215],
    'Mỹ Gia Phú Mỹ Hưng': [10.7265, 106.7165],
    'Quỹ đất Nhà Bè': [10.7125, 106.7105],
    'KCN Hiệp Phước': [10.6355, 106.7565],

    // Ngoại tỉnh & Khu nghỉ dưỡng
    'Khu nghỉ dưỡng Hồ Tràm': [10.4685, 107.4525],
    'Ixora Hồ Tràm by Fusion': [10.4715, 107.4585],
    'The Maris Vũng Tàu': [10.3725, 107.1125],
    'Đồi thông Đà Lạt': [11.9405, 108.4585],
    'Farmstay Bảo Lộc': [11.5355, 107.8125],
    'Grand World Phú Quốc': [10.3245, 103.8565],
    'KCN VSIP 1 & 2': [10.9525, 106.7025]
  };

  const DISTRICT_COORDS = {
    'Quận 1': [10.7769, 106.7009],
    'Thủ Thiêm': [10.7725, 106.7222],
    'Thảo Điền': [10.8038, 106.7336],
    'Phú Mỹ Hưng': [10.7285, 106.7188],
    'Bình Thạnh': [10.7950, 106.7218],
    'Khác': [10.7626, 106.6602]
  };

  // Deterministic pseudo-random helper so items stay consistent per page load
  function get4Distinct(i, pool) {
    const chosen = [];
    const ext = pool.exteriors[i % pool.exteriors.length];
    chosen.push(ext);
    
    const sources = [pool.interiors, pool.features, pool.exteriors];
    let srcIdx = 0;
    let step = 1;
    while (chosen.length < 4) {
      const list = sources[srcIdx % sources.length];
      const item = list[(i * 3 + step) % list.length];
      if (!chosen.includes(item)) {
        chosen.push(item);
      }
      step++;
      srcIdx++;
      if (step > 40) break;
    }
    return { photo: ext, gallery: chosen };
  }

  // Deterministic pseudo-random helper so items stay consistent per page load
  function generateItemsForCategory(cfg, count = 14) {
    const items = [];
    const pool = POOLS[cfg.photoSet] || POOLS.apartment;
    const projectList = (typeof PROJECTS_BY_TYPE !== 'undefined' && PROJECTS_BY_TYPE[CATEGORY_PROJECT_MAPPING[cfg.slug]]) || cfg.projects;
    
    // 14 strictly distinct ratios for price and area (0% duplicate values)
    const pricePerm = [0.15, 0.62, 0.08, 0.85, 0.38, 0.95, 0.23, 0.72, 0.45, 0.12, 0.88, 0.30, 0.53, 0.77];
    const areaPerm = [0.22, 0.78, 0.14, 0.91, 0.42, 0.05, 0.65, 0.33, 0.82, 0.55, 0.18, 0.70, 0.48, 0.96];

    for (let i = 0; i < count; i++) {
      const proj = projectList[i % projectList.length];
      const prefix = cfg.prefixes[i % cfg.prefixes.length];
      const adv = ADVISORS[i % ADVISORS.length];
      const spec = cfg.specsPool[i % cfg.specsPool.length];
      
      const { photo, gallery } = get4Distinct(i, pool);

      // Spread price and area realistically
      const ratio = pricePerm[i % pricePerm.length];
      const minP = cfg.priceRange[0];
      const maxP = cfg.priceRange[1];
      const rawPrice = minP + (maxP - minP) * ratio;
      const priceNum = cfg.isRent ? Math.round(rawPrice) : Number(rawPrice.toFixed(1));
      const priceDisplay = `${priceNum} ${cfg.unitPrice}`;

      const minA = cfg.areaRange[0];
      const maxA = cfg.areaRange[1];
      const areaNum = Math.round(minA + (maxA - minA) * areaPerm[i % areaPerm.length]);

      const code = `AST-${cfg.slug.slice(0, 3).toUpperCase()}-${101 + i}`;
      const badge = i % 4 === 0 ? 'VIP KIM CƯƠNG' : (i % 3 === 0 ? 'ĐỘC QUYỀN' : (cfg.isRent ? 'SẴN SÀNG Ở NGAY' : 'GIÁ TỐT THỊ TRƯỜNG'));

      const latBase = proj.lat || (typeof REAL_PROJECT_COORDS !== 'undefined' && REAL_PROJECT_COORDS[proj.name] && REAL_PROJECT_COORDS[proj.name][0]) || (DISTRICT_COORDS[proj.dist] && DISTRICT_COORDS[proj.dist][0]) || 10.7769;
      const lngBase = proj.lng || (typeof REAL_PROJECT_COORDS !== 'undefined' && REAL_PROJECT_COORDS[proj.name] && REAL_PROJECT_COORDS[proj.name][1]) || (DISTRICT_COORDS[proj.dist] && DISTRICT_COORDS[proj.dist][1]) || 106.7009;
      
      // Distinct street micro-offset so map pins never stack on top of each other
      const angle = (i * 2.39996) + (cfg.slug.length * 0.4);
      const distR = 0.0016 + (i % 5) * 0.0011;
      const lat = Number((latBase + Math.sin(angle) * distR).toFixed(5));
      const lng = Number((lngBase + Math.cos(angle) * distR * 1.08).toFixed(5));

      const pricePerSqm = cfg.isRent
        ? `~${Math.round((priceNum * 1000) / areaNum)} nghìn/m²`
        : `~${Math.round((priceNum * 1000) / areaNum)} tr/m²`;

      items.push({
        id: `${cfg.slug}-${i + 1}`,
        code,
        categorySlug: cfg.slug,
        categoryTitle: cfg.title,
        group: cfg.group,
        groupLabel: cfg.groupLabel,
        title: `${prefix} tại ${proj.name} — Mã ${code}`,
        project: proj.name,
        location: proj.loc,
        district: proj.dist,
        lat,
        lng,
        priceNum,
        priceDisplay,
        pricePerSqm,
        isRent: cfg.isRent,
        areaNum,
        areaDisplay: `${areaNum} m²`,
        specs: spec,
        badge,
        verified: i % 2 === 0,
        photo,
        gallery,
        advisor: adv,
        legal: cfg.isRent ? 'Hợp đồng công chứng minh bạch · Xuất hóa đơn VAT' : 'Sổ hồng / Sổ đỏ sở hữu lâu dài · Đã thẩm định 6 bước',
        description: `${prefix} thuộc ${proj.name} (${proj.loc}), diện tích ${areaNum} m², thiết kế tối ưu công năng (${spec}). ${cfg.desc} Được đội ngũ Asteria Property rà soát pháp lý đầy đủ và hỗ trợ xem thực tế 24/7.`
      });
    }
    return items;
  };

  const catalogBySlug = {};
  CATEGORY_CONFIGS.forEach(cfg => {
    catalogBySlug[cfg.slug] = {
      ...cfg,
      items: generateItemsForCategory(cfg, 14)
    };
  });

  window.ASTERIA_CATALOG = {
    configs: CATEGORY_CONFIGS,
    bySlug: catalogBySlug
  };
})();
