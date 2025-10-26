import React from 'react';
import { motion } from 'framer-motion';

const Terroir: React.FC = () => {
  const features = [
    { title: 'Thổ Nhưỡng Độc Đáo', description: 'Nho được trồng trên vùng đất giàu khoáng chất, tạo nên hương vị đậm đà và khác biệt.' },
    { title: 'Khí Hậu Lý Tưởng', description: 'Sự cân bằng hoàn hảo giữa nắng và gió, ngày và đêm, cho phép nho chín mọng một cách từ từ.' },
    { title: 'Quy Trình Thủ Công', description: 'Từng trái nho được thu hoạch bằng tay và lựa chọn kỹ lưỡng để đảm bảo chất lượng tuyệt đối.' },
  ];

  return (
    <div className="space-y-8">
      <h3 className="text-3xl font-bold text-red-gold mb-6">Dấu Ấn Của Vùng Đất</h3>
      {features.map((feature, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          className="flex items-start gap-4"
        >
          <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-red-gold/20 border border-red-gold/50 flex items-center justify-center font-bold text-red-gold">
            {index + 1}
          </div>
          <div>
            <h4 className="font-semibold text-xl text-white/90">{feature.title}</h4>
            <p className="text-white/70 mt-1">{feature.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Terroir;
