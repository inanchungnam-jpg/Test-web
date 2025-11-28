import React from 'react';

const stats = [
  { value: "12", label: "Lĩnh vực tích hợp" },
  { value: "100%", label: "Kết nối Real-time" },
  { value: "24/7", label: "Vận hành liên tục" },
  { value: "1K+", label: "Camera AI" },
];

const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-24 bg-teal-950 text-white relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x-0 md:divide-x divide-teal-800/50">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-teal-400 mb-4 font-mono tracking-tighter group-hover:scale-110 transition-transform duration-500">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-teal-200 uppercase tracking-[0.2em] font-medium border-t border-teal-800 pt-4 w-full max-w-[120px]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;