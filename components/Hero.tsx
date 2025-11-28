import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105" // Slight scale to prevent edge artifacts
        >
          {/* User provided link */}
          <source 
            src="https://www.pexels.com/download/video/34645150/" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>

        {/* Premium Gradient Overlay - Optimized for video visibility while maintaining text contrast */}
        <div className="absolute inset-0 bg-teal-950/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-transparent to-teal-950/60"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white mt-16">
        <div className="animate-fade-in-up max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-6 py-2 border border-teal-400/30 rounded-full bg-teal-900/40 backdrop-blur-md">
            <span className="text-teal-300 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
              Hệ thống điều hành thông minh
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight text-shadow-lg tracking-tight">
            TRUNG TÂM ĐIỀU HÀNH THÔNG TIN
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-teal-100 to-teal-300 filter drop-shadow-lg">
              TỈNH QUẢNG TRỊ
            </span>
          </h1>
          
          <div className="space-y-2 mb-12">
            <p className="text-lg md:text-2xl font-light max-w-3xl mx-auto text-gray-100 leading-relaxed drop-shadow-md">
              Ứng dụng Khoa học công nghệ - Phân tích Dữ liệu lớn
            </p>
            <p className="text-lg md:text-2xl font-light max-w-3xl mx-auto text-teal-200 leading-relaxed drop-shadow-md">
              Đổi mới sáng tạo & Chuyển đổi số toàn diện
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="#about"
              className="px-10 py-4 bg-white text-teal-950 font-bold text-sm uppercase tracking-widest rounded-sm hover:bg-teal-50 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transform hover:-translate-y-1"
            >
              Tìm hiểu thêm
            </a>
            <a
              href="#contact"
              className="px-10 py-4 border border-white/30 text-white font-bold text-sm uppercase tracking-widest rounded-sm hover:bg-white/10 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1"
            >
              Liên hệ ngay
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white/50 animate-bounce cursor-pointer hover:text-white transition-colors">
        <ChevronDown size={40} strokeWidth={1} />
      </div>
    </section>
  );
};

export default Hero;