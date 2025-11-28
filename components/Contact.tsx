import React from 'react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Contact Info & Map Side */}
          <div className="w-full lg:w-1/2 space-y-12">
            <div>
              <span className="text-teal-600 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                Kết nối với IOC
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-teal-950 leading-tight mb-6">
                Liên hệ <span className="text-teal-700">công tác</span>
              </h2>
              <div className="w-24 h-1 bg-teal-600 opacity-50 mb-8"></div>
              <p className="text-gray-500 text-lg font-light leading-relaxed">
                Chúng tôi luôn sẵn sàng lắng nghe ý kiến đóng góp của người dân và doanh nghiệp để xây dựng chính quyền số ngày càng hoàn thiện hơn.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-teal-700 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-950 mb-1">Địa chỉ</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Số 123, Đường Hùng Vương, TP. Đông Hà, Tỉnh Quảng Trị</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-teal-700 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-950 mb-1">Hotline</h4>
                    <p className="text-sm text-gray-500 font-mono">1900 1000</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-teal-700 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-950 mb-1">Email</h4>
                    <p className="text-sm text-gray-500">ioc@quangtri.gov.vn</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-teal-700 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-950 mb-1">Giờ làm việc</h4>
                    <p className="text-sm text-gray-500">07:30 - 17:00 (T2 - T6)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Styled Map */}
            <div className="w-full h-64 bg-gray-200 rounded-sm overflow-hidden border border-gray-100 relative group">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.338562622765!2d107.0864353!3d16.8093755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3140e562828b6117%3A0xc4f447d4e5699762!2zVHAuIMSQw7RuZyBIw6As Qu4bqjbmcgVHLhu4s!5e0!3m2!1svi!2s!4v1697555555555!5m2!1svi!2s" 
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'grayscale(100%) invert(0%) contrast(1.1)'}} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-1/2">
            <div className="bg-slate-50 p-10 md:p-12 border border-teal-100/50 shadow-2xl shadow-teal-900/5">
              <h3 className="text-2xl font-bold text-teal-950 mb-8">Gửi thông tin liên hệ</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-teal-800">Họ và tên</label>
                    <input 
                      type="text" 
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none transition-all placeholder:font-light"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-teal-800">Số điện thoại</label>
                    <input 
                      type="tel" 
                      placeholder="0912 xxx xxx"
                      className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none transition-all placeholder:font-light"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-teal-800">Email</label>
                  <input 
                    type="email" 
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none transition-all placeholder:font-light"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-teal-800">Nội dung</label>
                  <textarea 
                    rows={4}
                    placeholder="Nhập nội dung cần hỗ trợ..."
                    className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none transition-all placeholder:font-light resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-teal-900 text-white font-bold text-sm uppercase tracking-widest py-4 hover:bg-teal-800 transition-all duration-300 flex items-center justify-center gap-2 group">
                  <span>Gửi tin nhắn</span>
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;