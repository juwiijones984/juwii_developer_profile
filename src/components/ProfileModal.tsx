import { motion, AnimatePresence } from 'motion/react';
import { X, User } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl mx-4"
          >
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <div className="p-8">
                {/* Profile Picture */}
                <div className="flex justify-center mb-6">
                  <Avatar className="w-40 h-40 rounded-full border-4 border-white/20 shadow-2xl">
                    <AvatarImage src="/profile-picture-BhYZs6sw.jpg" alt="Profile Picture" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500">
                      <User className="w-20 h-20 text-white" />
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Name */}
                <h2 className="text-center text-white text-3xl mb-8">John Juwawa Sithole</h2>

                {/* Personal Details */}
                <div className="space-y-4">
                  <DetailRow label="ID Number" value="9403145461080" />
                  <DetailRow label="Gender" value="Male" />
                  <DetailRow label="Contact" value="066 370 6956" />
                  <DetailRow label="Email" value="juwiijones984@gmail.com" />
                  <DetailRow label="Languages" value="IsiZulu, SiSwati, English and Tsonga" />
                  <DetailRow label="Drivers License" value="C1" />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 py-3 border-b border-white/10">
      <span className="text-purple-300 min-w-[140px]">{label}</span>
      <span className="text-white/90">{value}</span>
    </div>
  );
}
