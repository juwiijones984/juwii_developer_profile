import { motion } from 'motion/react';

export function ThreeDCube() {
  return (
    <div className="w-full h-full flex items-center justify-center perspective-1000">
      <motion.div
        className="relative w-64 h-64"
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {/* Front Face */}
        <div 
          className="absolute w-64 h-64 bg-cyan-500/30 border-2 border-cyan-400/50 backdrop-blur-sm"
          style={{
            transform: 'translateZ(128px)',
          }}
        />
        
        {/* Back Face */}
        <div 
          className="absolute w-64 h-64 bg-purple-500/30 border-2 border-purple-400/50 backdrop-blur-sm"
          style={{
            transform: 'translateZ(-128px) rotateY(180deg)',
          }}
        />
        
        {/* Right Face */}
        <div 
          className="absolute w-64 h-64 bg-pink-500/30 border-2 border-pink-400/50 backdrop-blur-sm"
          style={{
            transform: 'rotateY(90deg) translateZ(128px)',
          }}
        />
        
        {/* Left Face */}
        <div 
          className="absolute w-64 h-64 bg-blue-500/30 border-2 border-blue-400/50 backdrop-blur-sm"
          style={{
            transform: 'rotateY(-90deg) translateZ(128px)',
          }}
        />
        
        {/* Top Face */}
        <div 
          className="absolute w-64 h-64 bg-indigo-500/30 border-2 border-indigo-400/50 backdrop-blur-sm"
          style={{
            transform: 'rotateX(90deg) translateZ(128px)',
          }}
        />
        
        {/* Bottom Face */}
        <div 
          className="absolute w-64 h-64 bg-violet-500/30 border-2 border-violet-400/50 backdrop-blur-sm"
          style={{
            transform: 'rotateX(-90deg) translateZ(128px)',
          }}
        />
      </motion.div>
    </div>
  );
}
