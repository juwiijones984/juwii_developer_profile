import { motion } from 'motion/react';
import { Code2, Database, Wrench, Lightbulb, Users, Clock, MessageSquare, Target, Zap, CheckCircle2, TrendingUp, Award } from 'lucide-react';
import { TiltCard } from './TiltCard';

const technicalSkills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'Kotlin', 'Jetpack Compose'],
  Backend: ['Java (Jakarta EE)', 'Node.js', 'Express.js'],
  Database: ['MySQL', 'MongoDB', 'Firebase', 'Database Design & Management'],
  Tools: ['Git', 'GitHub', 'NetBeans', 'VS Code', 'Android Studio', 'CI/CD', 'Deployment'],
  Other: ['Project Management', 'UI/UX Design', 'Graphic Design', 'Microsoft 365', 'Basic Networking', 'Customer Service']
};

const softSkills = [
  { icon: Zap, text: 'Quick Learner with Growth-Oriented Mindset' },
  { icon: Lightbulb, text: 'Strong Problem-Solving and Analytical Thinking' },
  { icon: Clock, text: 'Excellent Time Management and Organizational Skills' },
  { icon: MessageSquare, text: 'Effective Communicator with Strong Interpersonal Abilities' },
  { icon: Target, text: 'Works Well Under Pressure and Meets Deadlines' },
  { icon: Users, text: 'Team-Oriented with Proven Leadership Experience' },
  { icon: TrendingUp, text: 'Adaptable to New Technologies and Work Environments' },
  { icon: Award, text: 'Detail-Driven with Commitment to Quality and Innovation' }
];

const categoryIcons: Record<string, any> = {
  Frontend: Code2,
  Backend: Code2,
  Database: Database,
  Tools: Wrench,
  Other: Lightbulb
};

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl text-white mb-12 text-center">Skills & Expertise</h2>

          {/* Technical Skills */}
          <div className="mb-16">
            <h3 className="text-3xl text-white mb-8 flex items-center gap-3">
              <Code2 className="w-8 h-8 text-purple-400" />
              Technical Skills
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(technicalSkills).map(([category, skills], index) => {
                const Icon = categoryIcons[category];
                return (
                  <TiltCard
                    key={category}
                    tiltMaxAngle={8}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-6 h-6 text-purple-400" />
                        <h4 className="text-xl text-white">{category}</h4>
                      </div>
                      <div className="space-y-2">
                        {skills.map((skill, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + idx * 0.05 }}
                            className="flex items-center gap-2 text-white/80"
                          >
                            <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                            <span className="text-sm">{skill}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </TiltCard>
                );
              })}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="text-3xl text-white mb-8 flex items-center gap-3">
              <Users className="w-8 h-8 text-purple-400" />
              Soft Skills
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-purple-500/50 transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <skill.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <p className="text-white/90">{skill.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}