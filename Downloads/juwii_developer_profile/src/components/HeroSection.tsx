import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { ThreeDCube } from './ThreeDCube';
import { LottieAnimation, codingAnimationData } from './LottieAnimation';

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const name = "John Juwawa Sithole";
  const letters = name.split("");

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 opacity-30">
        <ThreeDCube />
      </div>

      {/* Lottie Animation - Top Right */}
      <div className="absolute top-20 right-10 w-40 h-40 opacity-60 hidden lg:block">
        <LottieAnimation animationData={codingAnimationData} />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* 3D Floating Elements */}
          <div className="relative">
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotateZ: [0, 5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-lg blur-xl"
            />
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotateZ: [0, -5, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-10 right-10 w-32 h-32 bg-pink-500/20 rounded-lg blur-xl"
            />

            {/* Animated Name */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl text-white mb-6 relative overflow-hidden">
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateX: -90 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    rotateX: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{
                    scale: 1.2,
                    rotateZ: [0, -10, 10, 0],
                    color: "#c084fc",
                    transition: { duration: 0.3 }
                  }}
                  className="inline-block"
                  style={{
                    display: 'inline-block',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
              
              {/* Animated Gradient Overlay */}
              <motion.div
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
            </h1>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
            Aspiring Software & ICT Developer
          </h2>

          <p className="text-lg sm:text-xl text-white/80 mb-12 max-w-3xl mx-auto">
            Building innovative digital solutions that empower communities across Africa
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center gap-2 shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              View Projects
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full flex items-center gap-2 border border-white/20 hover:bg-white/20 transition-colors"
            >
              Get in Touch
              <Mail className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Animated Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-20"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full mx-auto flex justify-center">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/50 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}