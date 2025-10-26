import React from 'react';
import MotionWrapper from './MotionWrapper';
import Timeline from './Timeline';

const Craftsmanship: React.FC = () => {
  return (
    <section id="craftsmanship" className="py-24 md:py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm uppercase tracking-[0.2em] text-red-gold font-semibold mb-4">Quy Trình Chế Tác</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Từ Vườn Nho Đến Ly Vang</h3>
            <p className="text-lg text-white/80 leading-relaxed">
              Mỗi giọt vang Thiên Kim đều trải qua một hành trình chế tác công phu, nơi truyền thống và công nghệ hiện đại giao thoa để tạo nên sự hoàn hảo.
            </p>
          </div>
        </MotionWrapper>
        <Timeline />
      </div>
    </section>
  );
};

export default Craftsmanship;
