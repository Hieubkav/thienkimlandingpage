import React from 'react';
import MotionWrapper from './MotionWrapper';

const ArtisanSpirits: React.FC = () => {
  return (
    <section id="ruou-manh" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <MotionWrapper>
            <div className="relative aspect-[3/4]">
                <img 
                  src="/media/artisan-spirits.webp" 
                  alt="Rượu Mạnh - Artisan Spirits" 
                  className="w-full h-full object-cover rounded-lg"
                />
            </div>
          </MotionWrapper>
          <MotionWrapper>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Rượu Mạnh Thủ Công</h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                Dành cho những người sành sỏi, bộ sưu tập rượu mạnh của Thiên Kim là kết quả của quá trình chưng cất đầy nghệ thuật và sự kiên nhẫn ủ trong nhiều năm.
              </p>
              <p className="text-white/70">
                Khám phá chiều sâu hương vị độc đáo, từ whisky khói đến gin thảo mộc tinh tế.
              </p>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default ArtisanSpirits;
