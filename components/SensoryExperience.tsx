import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper from './MotionWrapper';

const SensoryExperience: React.FC = () => {
  return (
    <section id="sensory-experience" className="relative py-32 md:py-48 text-center bg-fixed bg-cover bg-center" style={{backgroundImage: "url('/wine-cellar.jpg')"}}>
      <div className="absolute inset-0 bg-eerie-black/70" />
      <div className="relative container mx-auto px-6">
        <MotionWrapper>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Trải Nghiệm Giác Quan</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            Mở một chai Thiên Kim là khởi đầu cho một hành trình khám phá. Từ màu sắc ruby đậm, hương thơm phức hợp của trái cây chín và gỗ sồi, đến hậu vị mượt mà, kéo dài - mỗi khoảnh khắc là một trải nghiệm không thể quên.
          </p>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default SensoryExperience;
