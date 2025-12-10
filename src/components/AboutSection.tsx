import { motion } from 'motion/react';
import { GraduationCap, Rocket, Target, Building2, TrendingUp, Heart } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { LottieAnimation, rocketAnimationData } from './LottieAnimation';

export function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Advanced Diploma in ICT (Application Development) at University of Mpumalanga'
    },
    {
      icon: Building2,
      title: 'Founder',
      description: 'Nkundlande Tech and Elec Solutions',
      link: 'https://ntes-main-website.onrender.com/',
      note: 'Opening March 2026'
    },
    {
      icon: TrendingUp,
      title: 'Transition',
      description: 'From Electrical Engineering to ICT Development'
    },
    {
      icon: Heart,
      title: 'Mission',
      description: 'Building impactful software solutions for African communities'
    }
  ];

  return (
    <section id="about" className="min-h-screen py-20 px-6 relative">
      {/* Lottie Animation - Floating Rocket */}
      <div className="absolute top-40 right-10 w-32 h-32 opacity-50 hidden xl:block">
        <LottieAnimation animationData={rocketAnimationData} />
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl text-white mb-12 text-center">About Me</h2>

          {/* Introduction Paragraphs */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-white/10">
            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Hi, I'm John Juwawa Sithole, an aspiring Software and ICT Developer based in South Africa. I'm currently completing my Advanced Diploma in Information and Communication Technology (Application Development) at the University of Mpumalanga, expected to graduate in May 2026.
            </p>
            <p className="text-white/90 text-lg leading-relaxed">
              I transitioned from Electrical Engineering to ICT to pursue my passion for building impactful software solutions. As the founder of Nkundlande Tech and Elec Solutions, that was established in March 2025, focusing on innovative digital and electrical solutions that empower communities.
            </p>
          </div>

          {/* Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl text-white">Career Objective</h3>
            </div>
            <p className="text-white/80 text-lg pl-11">
              To create innovative, user-centered digital solutions that solve real-world challenges and promote technological growth in Africa.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <TiltCard
                key={index}
                tiltMaxAngle={8}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
                >
                  <highlight.icon className="w-10 h-10 text-purple-400 mb-4" />
                  <h4 className="text-xl text-white mb-2">{highlight.title}</h4>
                  <p className="text-white/80">
                    {highlight.description}
                    {highlight.link && (
                      <>
                        {' '}
                        <a 
                          href={highlight.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-400 hover:text-purple-300 underline"
                        >
                          Visit Website
                        </a>
                      </>
                    )}
                  </p>
                  {highlight.note && (
                    <p className="text-sm text-purple-300 mt-2">{highlight.note}</p>
                  )}
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}