import React, { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { FAQItem } from '../types';

const faqData: FAQItem[] = [
  {
    question: "IOC Quảng Trị là gì?",
    answer: "IOC (Intelligent Operation Center) là Trung tâm Điều hành Thông minh tỉnh Quảng Trị. Đây là hệ thống tích hợp dữ liệu và công nghệ hiện đại nhằm giám sát, phân tích và điều hành các hoạt động kinh tế - xã hội, đô thị thông qua dữ liệu thời gian thực, hỗ trợ lãnh đạo tỉnh ra quyết định chính xác và kịp thời."
  },
  {
    question: "Làm thế nào để gửi phản ánh hiện trường?",
    answer: "Người dân có thể gửi phản ánh qua ứng dụng di động 'Quảng Trị IOC' (có trên iOS và Android), Cổng thông tin tương tác 1022, hoặc gọi trực tiếp đến tổng đài 1900 1000. Hệ thống sẽ tự động tiếp nhận và chuyển đến đơn vị chức năng xử lý, đồng thời công khai kết quả xử lý."
  },
  {
    question: "Dữ liệu cá nhân của người dân có được bảo mật không?",
    answer: "Tuyệt đối an toàn. Hệ thống IOC Quảng Trị tuân thủ nghiêm ngặt các quy định của pháp luật về an toàn thông tin và bảo vệ dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP). Các dữ liệu đều được mã hóa và lưu trữ tại Trung tâm dữ liệu tiêu chuẩn quốc tế."
  },
  {
    question: "Lợi ích của IOC đối với người dân là gì?",
    answer: "IOC giúp tăng cường tính công khai, minh bạch trong xử lý thủ tục hành chính; giải quyết nhanh chóng các vấn đề dân sinh như an ninh trật tự, giao thông, y tế, giáo dục; và tạo cầu nối trực tiếp để người dân tham gia giám sát, đóng góp ý kiến xây dựng chính quyền."
  },
  {
    question: "Tôi có thể xem camera giao thông trực tuyến không?",
    answer: "Có. Thông qua ứng dụng công dân số hoặc cổng thông tin của IOC, người dân có thể xem hình ảnh từ các camera giao thông công cộng tại các nút giao trọng điểm để chủ động lộ trình di chuyển, tránh ùn tắc."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Header Section */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div>
              <span className="text-teal-600 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                Hỗ trợ thông tin
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-teal-950 leading-tight mb-6">
                Câu hỏi <br/>
                <span className="text-teal-700">thường gặp</span>
              </h2>
              <div className="w-24 h-1 bg-teal-600 opacity-50"></div>
            </div>
            
            <p className="text-gray-500 text-lg font-light leading-relaxed">
              Giải đáp những thắc mắc phổ biến về chức năng, cách thức hoạt động và quyền lợi của người dân khi sử dụng các dịch vụ của Trung tâm Điều hành Thông minh.
            </p>

            <div className="hidden lg:block p-8 bg-white border border-teal-100 rounded-sm shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                    <MessageCircle className="text-teal-700 w-6 h-6" />
                 </div>
                 <h4 className="font-bold text-teal-950">Bạn có câu hỏi khác?</h4>
              </div>
              <p className="text-sm text-gray-500 mb-6">Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc 24/7.</p>
              <a href="#contact" className="inline-block w-full py-3 text-center bg-teal-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-teal-800 transition-colors">
                Gửi câu hỏi ngay
              </a>
            </div>
          </div>

          {/* Accordion Section */}
          <div className="w-full lg:w-2/3">
            <div className="space-y-4">
              {faqData.map((item, index) => (
                <div 
                  key={index}
                  className={`group bg-white border transition-all duration-300 ${
                    openIndex === index 
                      ? 'border-teal-600 shadow-lg' 
                      : 'border-transparent hover:border-teal-100 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center p-6 md:p-8 text-left focus:outline-none"
                  >
                    <span className={`text-lg md:text-xl font-bold pr-8 transition-colors duration-300 ${
                      openIndex === index ? 'text-teal-800' : 'text-teal-950 group-hover:text-teal-700'
                    }`}>
                      {item.question}
                    </span>
                    <span className={`flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180 text-teal-600' : 'text-gray-400 group-hover:text-teal-500'
                    }`}>
                      {openIndex === index ? <Minus size={24} /> : <Plus size={24} />}
                    </span>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 md:px-8 pb-8 pt-0">
                      <p className="text-gray-500 font-light leading-relaxed border-t border-gray-100 pt-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;