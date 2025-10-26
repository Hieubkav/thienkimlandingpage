
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer 
        className="py-16 bg-black/30 border-t border-white/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-red-gold tracking-widest uppercase">Thiên Kim Wine</h3>
            <p className="mt-2 text-white/60 text-sm">Di Sản Vượt Thời Gian, Đẳng Cấp Của Tương Lai.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white/80 mb-4">Khám Phá</h4>
            <ul className="space-y-2">
              <li><a href="#philosophy" className="text-sm text-white/60 hover:text-red-gold transition-colors">Triết Lý</a></li>
              <li><a href="#collection" className="text-sm text-white/60 hover:text-red-gold transition-colors">Bộ Sưu Tập</a></li>
              <li><a href="#membership" className="text-sm text-white/60 hover:text-red-gold transition-colors">Thành Viên</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white/80 mb-4">Kết Nối</h4>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="text-white/60 hover:text-red-gold transition-colors"><FacebookIcon/></a>
              <a href="#" className="text-white/60 hover:text-red-gold transition-colors"><InstagramIcon/></a>
              <a href="#" className="text-white/60 hover:text-red-gold transition-colors"><TwitterIcon/></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Thiên Kim Wine. All Rights Reserved.</p>
          <p className="mt-1">Vui lòng thưởng thức có trách nhiệm. Sản phẩm dành cho người trên 18 tuổi.</p>
        </div>
      </div>
    </motion.footer>
  );
};

const FacebookIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const InstagramIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const TwitterIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>;

export default Footer;
