import React from 'react';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { NewsItem } from '../types';

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Triển khai thành công nền tảng tích hợp, chia sẻ dữ liệu cấp Tỉnh (LGSP)",
    excerpt: "Nền tảng giúp kết nối các hệ thống thông tin, cơ sở dữ liệu trong nội bộ tỉnh và kết nối với các hệ thống quốc gia, hướng tới chính phủ số.",
    date: "15 Tháng 10, 2023",
    category: "Chuyển đổi số",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "Hội nghị sơ kết 6 tháng đầu năm về Đề án 06 và Cải cách hành chính",
    excerpt: "Lãnh đạo tỉnh nhấn mạnh vai trò của dữ liệu dân cư trong việc đơn giản hóa thủ tục hành chính, phục vụ người dân và doanh nghiệp tốt hơn.",
    date: "22 Tháng 09, 2023",
    category: "Sự kiện",
    imageUrl: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "IOC Quảng Trị đón tiếp đoàn công tác cấp cao tham quan và làm việc",
    excerpt: "Giới thiệu các mô hình giám sát thông minh, hệ thống camera AI và quy trình xử lý phản ánh hiện trường tại trung tâm.",
    date: "05 Tháng 09, 2023",
    category: "Hoạt động",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000",
  }
];

const News: React.FC = () => {
  return (
    <section id="news" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-teal-600 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              Thông tin cập nhật
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-teal-950 leading-tight">
              Tin tức & <span className="text-teal-700">Sự kiện</span>
            </h2>
            <div className="w-24 h-1 bg-teal-600 mt-8 opacity-50"></div>
          </div>
          
          <a href="#" className="hidden md:flex items-center gap-2 text-teal-800 font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all duration-300">
            Xem tất cả tin tức <ArrowRight size={16} />
          </a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {newsData.map((item) => (
            <article key={item.id} className="group cursor-pointer flex flex-col h-full">
              {/* Image Container */}
              <div className="relative overflow-hidden mb-8 aspect-[4/3] rounded-sm">
                <div className="absolute inset-0 bg-teal-900/0 group-hover:bg-teal-900/10 transition-colors duration-500 z-10"></div>
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/95 text-teal-900 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 shadow-sm backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <div className="flex items-center gap-4 mb-4 text-gray-400 text-xs font-medium uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-teal-600" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-teal-950 mb-4 leading-snug group-hover:text-teal-700 transition-colors duration-300 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 font-light text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                  {item.excerpt}
                </p>

                <div className="mt-auto pt-6 border-t border-gray-100">
                  <span className="inline-flex items-center gap-2 text-teal-800 text-xs font-bold uppercase tracking-widest group-hover:gap-3 transition-all">
                    Đọc tiếp <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <div className="mt-12 md:hidden flex justify-center">
           <a href="#" className="px-8 py-3 border border-teal-900 text-teal-900 font-bold text-xs uppercase tracking-widest hover:bg-teal-900 hover:text-white transition-all">
              Xem tất cả
           </a>
        </div>
      </div>
    </section>
  );
};

export default News;