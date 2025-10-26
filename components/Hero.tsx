import React from 'react';
import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="relative z-10 container mx-auto px-6">
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-widest text-red-gold uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Thiên Kim
        </motion.h1>
        <div className="mt-4 md:mt-6">
           <AnimatedText text="Di Sản Vượt Thời Gian, Đẳng Cấp Của Tương Lai." />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
            <a href="#philosophy" className="mt-8 inline-block px-8 py-3 border border-red-gold text-red-gold font-semibold rounded-full hover:bg-red-gold hover:text-eerie-black transition-all duration-300">
                Khám Phá Câu Chuyện
            </a>
        </motion.div>
      </div>
      <motion.div 
        className="absolute bottom-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center items-start p-1">
            <motion.div 
                className="w-1 h-2 bg-white/80 rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
            </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
