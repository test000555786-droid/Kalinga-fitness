import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO } from '@/utils/constants';

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, y:10, scale:0.9 }}
            animate={{ opacity:1, y:0, scale:1 }}
            exit={{ opacity:0, y:10, scale:0.9 }}
            className="bg-white rounded-2xl shadow-2xl p-4 w-64 mb-2"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white"/>
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Kalinga Fitness</div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"/>
                  <span className="text-gray-500 text-xs">Online now</span>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-3 mb-3">
              <p className="text-gray-700 text-xs leading-relaxed">
                Hi! Ready to transform your body? Get a FREE trial session at Kalinga Fitness! 💪
              </p>
            </div>
            <a
              href={`https://wa.me/${GYM_INFO.whatsapp.replace("+","")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-500 hover:bg-green-600 text-white text-center py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              Chat Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.5)] transition-colors relative"
        aria-label="Chat on WhatsApp"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:0.2}}><X className="w-6 h-6 text-white"/></motion.div>
            : <motion.div key="wa" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.2}}><MessageCircle className="w-6 h-6 text-white fill-white"/></motion.div>
          }
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && (
          <motion.div
            animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-green-500"
          />
        )}
      </motion.button>
    </div>
  );
}