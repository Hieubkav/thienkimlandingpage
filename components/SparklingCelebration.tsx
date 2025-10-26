import React from 'react';
import MotionWrapper from './MotionWrapper';

const SparklingCelebration: React.FC = () => {
  return (
    <section id="vang-sui" className="py-24 md:py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <MotionWrapper>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Vang Sủi Tinh Tế</h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                Hoàn hảo cho những khoảnh khắc kỷ niệm. Dòng vang sủi của chúng tôi mang đến sự tươi mới, thanh lịch với những bọt tăm sống động, đánh thức mọi giác quan.
              </p>
              <p className="text-white/70">
                Được làm theo phương pháp truyền thống, mỗi chai là một lời chúc cho niềm vui và sự thành công.
              </p>
            </div>
          </MotionWrapper>
          <MotionWrapper>
            <div className="relative aspect-[3/4]">
                <img 
                  src="/media/sparkling-celebration.webp" 
                  alt="Vang Sủi - Sparkling Celebration" 
                  className="w-full h-full object-cover rounded-lg"
                />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default SparklingCelebration;
