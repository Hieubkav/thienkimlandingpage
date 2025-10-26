import React from 'react';
import MotionWrapper from './MotionWrapper';
import Terroir from './Terroir';

const SignatureBlend: React.FC = () => {
  return (
    <section id="vang-thuong-hang" className="py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <MotionWrapper>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Vang Thượng Hạng</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Dòng vang chủ đạo của Thiên Kim, là biểu tượng của sự sang trọng và hương vị phức hợp, được ủ trong những thùng gỗ sồi quý hiếm.
            </p>
          </div>
        </MotionWrapper>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <MotionWrapper>
              <div className="relative aspect-[3/4]">
                <img 
                  src="/media/signature-blend.webp" 
                  alt="Vang Thượng Hạng - Signature Blend" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
          </MotionWrapper>
          <MotionWrapper>
            <Terroir />
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default SignatureBlend;
