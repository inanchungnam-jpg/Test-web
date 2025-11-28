import React from 'react';
import { MapPin, Phone, Mail, Facebook, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl text-white uppercase tracking-wider">Trung tâm Điều hành thông tin tỉnh</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Đơn vị tiên phong trong việc ứng dụng công nghệ thông tin vào quản lý nhà nước, hướng tới một nền hành chính hiện đại, minh bạch và hiệu quả.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">Thông tin liên hệ</h4>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
              <span>Số 123, Đường Hùng Vương, TP. Đông Hà, Tỉnh Quảng Trị</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
              <span>(0233) 3 123 456</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
              <span>ioc@quangtri.gov.vn</span>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Cổng thông tin điện tử Tỉnh</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Dịch vụ công trực tuyến</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Báo Quảng Trị</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Sở Thông tin & Truyền thông</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
             <h4 className="text-lg font-bold text-white mb-4">Kết nối</h4>
             <div className="flex space-x-4">
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition-all">
                 <Facebook className="w-5 h-5 text-white" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition-all">
                 <Globe className="w-5 h-5 text-white" />
               </a>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Trung tâm Điều hành Thông tin Tỉnh Quảng Trị. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;