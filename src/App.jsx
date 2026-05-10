import React, { useState, useCallback } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgress, BackToTop } from "@/components/AnimationEffects";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Projects from "@/pages/Projects";
import Volunteer from "@/pages/Volunteer";
import Donate from "@/pages/Donate";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
        <Route path="/volunteer" element={<PageTransition><Volunteer /></PageTransition>} />
        <Route path="/donate" element={<PageTransition><Donate /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

import FloatingRegisterButton from "@/components/FloatingRegisterButton";
import EventRegistrationModal from "@/components/EventRegistrationModal";
import EventPosterModal from "@/components/EventPosterModal";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isPosterOpen, setIsPosterOpen] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  
  const handleComplete = useCallback(() => {
    setLoading(false);
    // Show poster 500ms after splash screen disappears
    setTimeout(() => {
      setIsPosterOpen(true);
    }, 500);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />
        {loading && <Preloader onComplete={handleComplete} />}
        <BrowserRouter>
          <ScrollToTop />
          <ScrollProgress />
          <Navbar />
          <main>
            <AnimatedRoutes />
          </main>
          <Footer />
          <BackToTop />
          
          {/* Global Event Poster Popup */}
          <EventPosterModal 
            isOpen={isPosterOpen} 
            onClose={() => setIsPosterOpen(false)} 
            onRegister={() => setIsEventModalOpen(true)}
          />

          {/* Global Event Registration */}
          <FloatingRegisterButton onClick={() => setIsEventModalOpen(true)} />
          <EventRegistrationModal 
            isOpen={isEventModalOpen} 
            onClose={() => setIsEventModalOpen(false)} 
          />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
