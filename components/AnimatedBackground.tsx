import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      <motion.div
        className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-cherry-wine/5 via-transparent to-red-gold/3"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <div className="absolute inset-0 bg-eerie-black/80 backdrop-blur-[120px]" />
    </div>
  );
};

export default AnimatedBackground;