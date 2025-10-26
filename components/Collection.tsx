import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper from './MotionWrapper';

interface CollectionItemProps {
  name: string;
  description: string;
  year: number;
  delay: number;
}

const CollectionItem: React.FC<CollectionItemProps> = ({ name, description, year, delay }) => (
  <motion.div
    className="border border-white/10 p-6 rounded-lg bg-black/20 hover:border-red-gold/50 hover:bg-cherry-wine/10 transition-all duration-300"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.6, delay }}
  >
    <div className="flex justify-between items-baseline">
      <h4 className="text-xl font-bold text-white/90">{name}</h4>
      <span className="text-sm font-mono text-red-gold">{year}</span>
    </div>
    <p className="mt-2 text-white/70">{description}</p>
  </motion.div>
);

const Collection: React.FC = () => {
  const collectionItems = [
    { name: 'Di Sản Hoàng Gia', description: 'Một chai Cabernet Sauvignon mạnh mẽ, đậm đà, ủ 24 tháng.', year: 2018 },
    { name: 'Bản Giao Hưởng', description: 'Sự pha trộn tinh tế giữa Merlot và Syrah, tạo nên hương vị hài hòa.', year: 2020 },
    { name: 'Ngọc Trai Đen', description: 'Phiên bản Pinot Noir giới hạn, thanh lịch với hương dâu rừng và đất ẩm.', year: 2021 },
    { name: 'Ánh Kim Cương', description: 'Chardonnay tươi mát, sảng khoái, mang hương vị của táo xanh và vani.', year: 2022 },
  ];

  return (
    <section id="collection" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Bộ Sưu Tập Tuyển Chọn</h2>
            <p className="text-lg text-white/80">
              Khám phá những chai vang độc đáo trong bộ sưu tập của chúng tôi, mỗi chai là một câu chuyện riêng, một dấu ấn không thể phai mờ.
            </p>
          </div>
        </MotionWrapper>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {collectionItems.map((item, index) => (
            <CollectionItem key={index} {...item} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
