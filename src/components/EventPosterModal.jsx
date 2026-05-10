import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import posterImg from "@/assets/event_poster.png";
import logo from "@/assets/iconlumina.png";

const EventPosterModal = ({ isOpen, onClose, onRegister }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[110] grid place-items-center p-4 md:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            layoutId="event-register-transition"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, x: "40vw", y: "40vh", transition: { duration: 0.5, ease: "easeInOut" } }}
            className="relative w-full max-w-[400px] bg-card rounded-2xl shadow-2xl z-[111] overflow-hidden border border-border"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors z-10 backdrop-blur-md"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Poster Image */}
            <div className="w-full aspect-[4/5] bg-muted relative">
              <img
                src={posterImg}
                alt="Event Poster"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Actions - Logo Button with Tooltip */}
            <div className="absolute bottom-6 right-6 z-20">
              <div className="relative flex flex-col items-end">
                {/* Tooltip */}
                <div className="absolute -top-12 right-0 px-4 py-2 glass-dark rounded-xl border border-amber-400/50 shadow-gold text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-400 whitespace-nowrap">
                  Register Now
                  {/* Tooltip Arrow */}
                  <div className="absolute bottom-[-5px] right-6 w-2.5 h-2.5 bg-[#0a0f16] border-r border-b border-amber-400/50 rotate-45" />
                </div>

                {/* Logo Button */}
                <div className="relative cursor-pointer" onClick={() => {
                  onClose();
                  setTimeout(() => onRegister(), 500);
                }}>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center overflow-hidden border-2 border-amber-400 z-10"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 bg-amber-400 rounded-full"
                    />
                    <img src={logo} alt="Register" className="w-10 h-10 object-contain relative z-10 p-1" />
                  </motion.button>
                  <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-2xl animate-pulse -z-10" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventPosterModal;
