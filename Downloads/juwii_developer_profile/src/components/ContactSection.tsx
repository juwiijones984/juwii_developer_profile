import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Github, MapPin, Briefcase, Globe } from 'lucide-react';
import { TiltCard } from './TiltCard';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'juwiijones984@gmail.com',
    link: 'mailto:juwiijones984@gmail.com'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '0663706956',
    link: 'tel:0663706956'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'john-joao-sithole',
    link: 'https://linkedin.com/in/john-joao-sithole'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'juwiijones984',
    link: 'https://github.com/juwiijones984'
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'NTES',
    link: 'https://ntes-main-website.onrender.com/'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'South Africa',
    link: null
  }
];

export function ContactSection() {
  return (
    <section id="contact" className="min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl text-white mb-4 text-center">Let's Connect</h2>
          <p className="text-white/70 text-center mb-12 text-lg">
            Interested in collaborating or have a project in mind? I'd love to hear from you!
          </p>

          {/* Contact Info Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <TiltCard
                key={index}
                tiltMaxAngle={8}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <contact.icon className="w-7 h-7 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">{contact.label}</p>
                      {contact.link ? (
                        <a
                          href={contact.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-purple-400 transition-colors break-all"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p className="text-white">{contact.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>

          {/* Availability Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Briefcase className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl text-white">Available for Opportunities</h3>
            </div>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Currently seeking full-time positions and freelance projects in software development and ICT. Let's build something amazing together!
            </p>
          </motion.div>

          {/* Decorative 3D Elements */}
          <motion.div
            animate={{ 
              rotateZ: [0, 360],
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -z-10 top-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              rotateZ: [360, 0],
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -z-10 bottom-20 left-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  );
}