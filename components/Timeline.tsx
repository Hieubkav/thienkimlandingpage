import React from 'react';
import { motion } from 'framer-motion';

const Timeline: React.FC = () => {
  const steps = [
    { title: 'Thu Hoạch', description: 'Những chùm nho tốt nhất được hái bằng tay vào thời điểm hoàn hảo.' },
    { title: 'Lên Men', description: 'Quá trình lên men được kiểm soát nhiệt độ nghiêm ngặt để giữ trọn vẹn hương thơm.' },
    { title: 'Ủ Thùng Gỗ Sồi', description: 'Rượu được ủ trong những thùng gỗ sồi Pháp, phát triển sự phức hợp và chiều sâu.' },
    { title: 'Đóng Chai', description: 'Sau khi đạt đến độ chín muồi, rượu được đóng chai và tiếp tục nghỉ ngơi trước khi đến tay bạn.' },
  ];

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="absolute left-3 md:left-1/2 w-0.5 h-full bg-white/20 -translate-x-1/2" />
      {steps.map((step, index) => (
        <motion.div
          key={index}
          className="relative mb-8 pl-10 md:pl-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
        >
          <div className="md:flex items-center" style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
            <div className="md:w-1/2" />
            <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8 md:text-right'}`}>
              <div className="absolute left-3 md:left-1/2 w-4 h-4 bg-red-gold rounded-full -translate-x-1/2 mt-1.5 border-4 border-eerie-black" />
              <div className="p-4 rounded-lg bg-black/20 border border-white/10">
                <h4 className="text-xl font-bold text-red-gold mb-1">{`0${index + 1}. ${step.title}`}</h4>
                <p className="text-white/70">{step.description}</p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;
