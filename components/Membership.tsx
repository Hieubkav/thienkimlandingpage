import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper from './MotionWrapper';

const Membership: React.FC = () => {
  return (
    <section id="membership" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <MotionWrapper>
          <div className="relative max-w-5xl mx-auto p-8 md:p-16 text-center bg-gradient-to-br from-cherry-wine/20 to-red-gold/20 rounded-2xl overflow-hidden border border-white/10">
            <div className="absolute -top-16 -left-16 w-48 h-48 bg-red-gold/50 rounded-full filter blur-3xl opacity-50"></div>
            <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-cherry-wine/50 rounded-full filter blur-3xl opacity-50"></div>
            
            <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Gia Nhập Câu Lạc Bộ Thiên Kim</h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                    Trở thành thành viên để nhận những đặc quyền độc nhất: tiếp cận các phiên bản giới hạn, lời mời tham gia sự kiện thử rượu riêng tư và những ưu đãi chỉ dành cho bạn.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                    <input 
                        type="email" 
                        placeholder="Nhập địa chỉ email của bạn"
                        className="w-full px-6 py-3 bg-eerie-black/50 border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-gold focus:border-red-gold transition-all"
                        aria-label="Email for membership"
                    />
                    <motion.button 
                        className="px-8 py-3 bg-red-gold text-eerie-black font-bold rounded-full whitespace-nowrap"
                        whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >
                        Đăng Ký
                    </motion.button>
                </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default Membership;