import React from 'react';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-20">
      {/* HERO SECTION */}
      <section className="relative bg-slate-900 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[url('/assets/hero-villa.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/60 border border-red-700/50 text-red-200 text-xs font-semibold tracking-wide uppercase">
            <span>Đại lý phân phối F1 & Bất động sản độc quyền</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight max-w-3xl leading-tight">
            Tìm một nơi đáng thuộc về.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light">
            Bộ sưu tập dinh thự, biệt thự ven sông và căn hộ hạng sang được thẩm định pháp lý và kiểm duyệt khắt khe bởi Asteria.
          </p>

          {/* SEARCH COMPONENT (Zillow/Rever style) */}
          <div className="bg-white p-4 rounded-2xl shadow-2xl max-w-4xl text-slate-900 flex flex-col md:flex-row gap-3 items-center">
            <div className="flex-1 w-full">
              <label htmlFor="search-loc" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Khu vực hoặc Dự án</label>
              <input id="search-loc" type="text" placeholder="Thủ Thiêm, Thảo Điền, Quận 1, Phú Mỹ Hưng..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div className="w-full md:w-48">
              <label htmlFor="search-type" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Loại hình</label>
              <select id="search-type" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-red-800">
                <option>Tất cả loại hình</option>
                <option>Căn hộ hạng sang</option>
                <option>Biệt thự & Dinh thự</option>
                <option>Penthouse / Sky Villa</option>
                <option>Shophouse thương mại</option>
              </select>
            </div>
            <div className="w-full md:w-auto pt-2 md:pt-5">
              <button className="w-full md:w-auto bg-red-800 hover:bg-red-900 text-white font-semibold px-8 py-3 rounded-lg transition shadow-md">
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PILLARS (Phương án B Business Model) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-800 flex items-center justify-center font-bold text-lg">1</div>
            <h2 className="text-lg font-bold text-slate-900">Bảo mật thông tin chủ nhà 100%</h2>
            <p className="text-sm text-slate-600">Tuyệt đối không lộ số điện thoại, giấy tờ cá nhân hay thông tin riêng tư ra bên ngoài. Asteria đại diện thẩm định và làm việc trực tiếp.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-800 flex items-center justify-center font-bold text-lg">2</div>
            <h2 className="text-lg font-bold text-slate-900">Đại lý F1 & Quỹ căn độc quyền</h2>
            <p className="text-sm text-slate-600">Tiếp cận bảng giá gốc từ các Chủ đầu tư hàng đầu (Masterise, Gamuda, CapitaLand, SonKim Land) cùng chính sách chiết khấu tốt nhất.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-800 flex items-center justify-center font-bold text-lg">3</div>
            <h2 className="text-lg font-bold text-slate-900">Quy trình thẩm định & Sa bàn 1-1</h2>
            <p className="text-sm text-slate-600">Chuyên viên F1 đưa đón bằng xe riêng, cung cấp bản vẽ mặt bằng kỹ thuật chuẩn tỷ lệ 1:100 và tư vấn giải pháp tài chính tối ưu.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
