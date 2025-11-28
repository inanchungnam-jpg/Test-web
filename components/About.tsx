import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background number */}
      <div className="absolute top-20 right-0 text-[300px] font-bold text-gray-50 opacity-[0.03] select-none -z-10 leading-none">
        IOC
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-10">
            <div className="space-y-4">
              <span className="text-teal-600 font-bold tracking-[0.2em] uppercase text-sm pl-4 border-l-4 border-teal-600">
                Giới thiệu chung
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-teal-950 leading-tight">
                Bộ não số của <br/>
                <span className="text-teal-700">Đô thị thông minh</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
              <p>
                <strong className="text-teal-900 font-semibold">Trung tâm Điều hành Thông tin tỉnh Quảng Trị</strong> được xây dựng với mục tiêu trở thành nền tảng cốt lõi trong lộ trình chuyển đổi số của tỉnh. Đây là nơi tổng hợp, chỉ huy và điều hành toàn bộ các hoạt động kinh tế - xã hội.
              </p>
              <p>
                Thông qua việc kết nối dữ liệu thời gian thực từ các Sở, Ban, Ngành, IOC cung cấp cho lãnh đạo tỉnh cái nhìn toàn cảnh 360 độ, hỗ trợ ra quyết định <span className="italic text-teal-800">nhanh chóng - chính xác - kịp thời</span>.
              </p>
            </div>
            
            <div className="pt-6">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {['Giám sát 24/7', 'Phân tích Big Data', 'Cảnh báo tự động', 'Kết nối người dân'].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 group">
                      <div className="w-10 h-1 bg-teal-200 group-hover:bg-teal-600 transition-colors duration-300"></div>
                      <span className="text-teal-900 font-medium tracking-wide">{item}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="relative rounded-sm overflow-hidden shadow-2xl transition-transform duration-700 hover:-translate-y-2">
              <div className="absolute inset-0 bg-teal-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600"
                alt="High Tech Operations Center"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
            {/* Minimalist Decoration */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gray-100 -z-10"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-teal-100 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;