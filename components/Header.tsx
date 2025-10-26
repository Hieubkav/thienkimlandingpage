
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { name: 'Triết lý', href: '#philosophy' },
    { name: 'Vang Thượng Hạng', href: '#vang-thuong-hang' },
    { name: 'Vang Sủi', href: '#vang-sui' },
    { name: 'Rượu Mạnh', href: '#ruou-manh' },
    { name: 'Bộ Sưu Tập', href: '#collection' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
        <div className={`absolute inset-0 transition-all duration-300 ${scrolled ? 'bg-eerie-black/80 backdrop-blur-lg' : 'bg-transparent'}`}></div>
        <div className="relative container mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" className="flex items-center">
                <img 
                  src="https://winecellarclone.vercel.app/media/logo.webp" 
                  alt="Thiên Kim Logo" 
                  className="h-8 md:h-10 object-contain"
                />
            </a>
            <nav className="hidden md:flex items-center space-x-8">
                {navItems.map((item, index) => (
                    <a key={index} href={item.href} className="text-sm font-medium text-white/80 hover:text-red-gold transition-colors duration-300 relative group">
                        {item.name}
                        <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-red-gold group-hover:w-full transition-all duration-300"></span>
                    </a>
                ))}
            </nav>
            <a href="#membership" className="hidden md:inline-block px-6 py-2 border border-red-gold text-red-gold text-sm font-semibold rounded-full hover:bg-red-gold hover:text-eerie-black transition-all duration-300">
                Gia Nhập
            </a>
        </div>
    </motion.header>
  );
};

export default Header;
