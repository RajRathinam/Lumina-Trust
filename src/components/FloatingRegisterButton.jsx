import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import logo from "@/assets/iconlumina.png";

const FloatingRegisterButton = ({ onClick }) => {
  const [isAutoShowing, setIsAutoShowing] = useState(true);

  useEffect(() => {
    let timeout;
    
    const hide = () => {
      setIsAutoShowing(false);
      // Wait for 10-25 seconds before showing again
      const nextShowDelay = Math.floor(Math.random() * 15000) + 10000;
      timeout = setTimeout(show, nextShowDelay);
    };

    const show = () => {
      setIsAutoShowing(true);
      // Stay visible for 5 seconds
      timeout = setTimeout(hide, 5000);
    };

    // Start the initial cycle (already true, so hide after 5s)
    timeout = setTimeout(hide, 5000);

    return () => clearTimeout(timeout);
  }, []);

  const tooltipVariants = {
    hidden: { opacity: 0, x: 20, scale: 0.8 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate={isAutoShowing ? "visible" : "hidden"}
      whileHover="visible"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-4 cursor-pointer"
    >
      {/* Tooltip */}
      <motion.div
        variants={tooltipVariants}
        className="relative px-5 py-2.5 glass-dark rounded-2xl border border-amber-400/50 shadow-gold text-[12px] font-extrabold uppercase tracking-[0.2em] text-amber-400 whitespace-nowrap pointer-events-none"
      >
        {/* Pointer Arrow */}
        <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-3 h-3 bg-[#0a0f16] border-r border-t border-amber-400/50 rotate-45" />
        Register Now
      </motion.div>

      {/* Button Wrapper */}
      <div className="relative" onClick={onClick}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center overflow-hidden border-2 border-amber-400 z-10"
        >
          {/* Internal Pulse */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-amber-400 rounded-full"
          />
          
          <img src={logo} alt="Lumina" className="w-10 h-10 object-contain relative z-10 p-1" />
        </motion.button>

        {/* Outer Glow */}
        <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-2xl animate-pulse -z-10" />
      </div>
    </motion.div>
  );
};

export default FloatingRegisterButton;
