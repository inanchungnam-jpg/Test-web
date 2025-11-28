import React from 'react';
import { 
  Activity, 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  Car,
  FileText,
} from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: "Kinh tế - Xã hội",
    description: "Dashboard giám sát các chỉ tiêu kinh tế vĩ mô, thu chi ngân sách và đầu tư công theo thời gian thực.",
    icon: Activity
  },
  {
    title: "An ninh & Trật tự",
    description: "Hệ thống camera AI nhận diện thông minh, giám sát an ninh trật tự và an toàn giao thông đô thị.",
    icon: ShieldCheck
  },
  {
    title: "Hành chính công",
    description: "Theo dõi tiến độ xử lý hồ sơ, đánh giá chất lượng phục vụ và mức độ hài lòng của người dân.",
    icon: FileText
  },
  {
    title: "Y tế & Giáo dục",
    description: "Số hóa dữ liệu khám chữa bệnh, hồ sơ sức khỏe điện tử và quản lý hệ thống giáo dục toàn diện.",
    icon: Stethoscope
  },
  {
    title: "Giao thông vận tải",
    description: "Bản đồ số giao thông, giám sát phương tiện vận tải hành khách và điều phối luồng tuyến.",
    icon: Car
  },
  {
    title: "Tương tác Công dân",
    description: "Kênh tiếp nhận phản ánh hiện trường (PAHT), cầu nối trực tiếp giữa Chính quyền và Người dân.",
    icon: Users
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-teal-600 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Hệ sinh thái số
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-teal-950 mb-8">Lĩnh vực Giám sát</h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto opacity-50"></div>
          <p className="mt-8 text-gray-500 text-lg font-light leading-relaxed">
            Hệ thống IOC Quảng Trị tích hợp đa lĩnh vực, đảm bảo bao quát mọi mặt của đời sống xã hội với công nghệ tiên tiến nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-transparent hover:border-teal-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-teal-600 transition-all duration-300 group-hover:h-full"></div>
              
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-8 group-hover:bg-teal-900 transition-colors duration-500">
                <feature.icon strokeWidth={1.5} className="w-8 h-8 text-teal-700 group-hover:text-white transition-colors duration-500" />
              </div>
              
              <h3 className="text-2xl font-bold text-teal-950 mb-4 group-hover:text-teal-700 transition-colors">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed font-light">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;