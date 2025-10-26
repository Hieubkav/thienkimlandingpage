import React from 'react';
import MotionWrapper from './MotionWrapper';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-sm uppercase tracking-[0.2em] text-red-gold font-semibold mb-4">Triết Lý Của Chúng Tôi</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Nghệ Thuật Từ Di Sản</h3>
            <p className="text-lg text-white/80 leading-relaxed">
              Tại Thiên Kim, chúng tôi tin rằng mỗi chai vang là một tác phẩm nghệ thuật, là sự kết tinh của di sản hàng thế kỷ và tinh hoa của đất trời. Sứ mệnh của chúng tôi là tạo ra những loại rượu vang không chỉ hảo hạng về hương vị mà còn mang trong mình một câu chuyện, một hành trình của đam mê, sự tỉ mỉ và lòng tôn kính dành cho thiên nhiên.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default Philosophy;
