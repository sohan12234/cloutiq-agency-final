/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';
import { 
  ArrowUpRight, 
  Instagram, 
  Linkedin, 
  Mail,
  MessageCircle, 
  Send, 
  Menu, 
  X, 
  ChevronRight, 
  Globe, 
  Search, 
  Zap, 
  Layout, 
  Users, 
  TrendingUp 
} from 'lucide-react';
import * as THREE from 'three';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// --- Form Schema ---
const enquirySchema = z.object({
  name: z.string().min(2, "Name is too short"),
  brandName: z.string().min(2, "Brand name is too short"),
  phone: z.string().min(10, "Invalid phone number"),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

// --- Components ---

const AbstractShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03]">
      <svg className="absolute top-0 right-0 w-1/2 h-full" viewBox="0 0 500 1000">
        <motion.path 
          d="M 100 100 Q 400 200 100 500 T 100 900" 
          stroke="white" 
          strokeWidth="2" 
          fill="none" 
          animate={{ d: [
            "M 100 100 Q 400 200 100 500 T 100 900",
            "M 150 50 Q 300 350 150 450 T 150 850",
            "M 100 100 Q 400 200 100 500 T 100 900"
          ]}}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      <svg className="absolute bottom-0 left-0 w-1/2 h-full" viewBox="0 0 500 1000">
        <motion.path 
          d="M 400 900 Q 100 800 400 500 T 400 100" 
          stroke="white" 
          strokeWidth="2" 
          fill="none" 
          animate={{ d: [
            "M 400 900 Q 100 800 400 500 T 400 100",
            "M 350 950 Q 200 650 350 550 T 350 150",
            "M 400 900 Q 100 800 400 500 T 400 100"
          ]}}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
};

const CursorFollower = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      animate={{ 
        x: mousePos.x - 30, 
        y: mousePos.y - 30,
      }}
      transition={{ type: "spring", damping: 20, stiffness: 150, mass: 0.5 }}
      className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[100] hidden lg:block cursor-difference"
    />
  );
};

const Crosshairs = () => (
  <div className="fixed inset-0 pointer-events-none z-50 mix-blend-difference hidden lg:block">
    <div className="absolute top-10 left-10 w-6 h-[1px] bg-white opacity-50" />
    <div className="absolute top-10 left-10 w-[1px] h-6 bg-white opacity-50" />
    <div className="absolute top-10 right-10 w-6 h-[1px] bg-white opacity-50 block transform -translate-x-full" />
    <div className="absolute top-10 right-10 w-[1px] h-6 bg-white opacity-50 block" />
    <div className="absolute bottom-10 left-10 w-6 h-[1px] bg-white opacity-50" />
    <div className="absolute bottom-10 left-10 w-[1px] h-6 bg-white opacity-50 block transform -translate-y-full" />
    <div className="absolute bottom-10 right-10 w-6 h-[1px] bg-white opacity-50 block transform -translate-x-full" />
    <div className="absolute bottom-10 right-10 w-[1px] h-6 bg-white opacity-50 block transform -translate-y-full" />
  </div>
);

const ThreeBackground = () => {
  return (
    <>
      <div className="fixed inset-0 mesh-gradient pointer-events-none z-0" />
      <div className="noise-overlay" />
      <AbstractShapes />
      <div className="fixed inset-0 arty-dot-grid opacity-[0.07] pointer-events-none z-0" />
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Background Marquee for Arty Vibe */}
        <div className="absolute top-[20%] -left-10 w-[200%] opacity-[0.03] select-none">
          <div className="marquee text-[15vw] font-black italic uppercase leading-none text-white whitespace-nowrap">
            SCALE POWER VISION GROWTH IMPACT AUTHORITY SCALE POWER VISION GROWTH IMPACT AUTHORITY
          </div>
        </div>
        <div className="absolute bottom-[20%] -right-10 w-[200%] opacity-[0.03] select-none">
          <div className="marquee text-[15vw] font-black italic uppercase leading-none text-white whitespace-nowrap" style={{ animationDirection: 'reverse' }}>
            CREATIVE ELITE DOMINANCE FUTURE REVOLUTION CREATIVE ELITE DOMINANCE FUTURE REVOLUTION
          </div>
        </div>
        
        {/* Giant decorative background text */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black italic opacity-[0.02] text-transparent text-stroke select-none pointer-events-none">
          ART
        </div>
        <div className="absolute bottom-10 left-[5%] text-xs font-mono text-white/20 select-none tracking-[0.5em] origin-bottom-left -rotate-90">
          EXPERIMENTAL PRODUCTION
        </div>
      </div>
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] iridescent-glow opacity-30 pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] iridescent-glow opacity-20 pointer-events-none z-0" />
      
      {/* 3D Floating UI Shapes */}
      <div className="fixed inset-0 perspective-2000 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            y: [0, -60, 20, 0], 
            rotateX: [10, 35, -10, 10],
            rotateY: [-10, 20, -20, -10],
            z: [0, 150, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute top-20 right-[10%] w-80 h-80 glass-3d rounded-[50px] opacity-20 hidden lg:flex items-center justify-center"
        >
          <div className="w-2/3 h-2/3 iridescent-glow blur-[60px] opacity-40 shadow-[0_0_100px_rgba(79,70,229,0.3)]" />
        </motion.div>

        <motion.div 
          animate={{ 
            y: [0, 80, -40, 0], 
            rotateX: [-20, -45, 10, -20],
            rotateY: [20, 45, -10, 20],
            z: [0, -100, 100, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute bottom-40 left-[5%] w-64 h-64 glass-3d rounded-full opacity-10 hidden lg:flex items-center justify-center"
        >
          <div className="w-1/2 h-1/2 iridescent-glow blur-[50px] bg-brand-secondary/30" />
        </motion.div>

        {/* Abstract 3D Lines/Shapes */}
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-white/5 rounded-full opacity-20 pointer-events-none"
        />

        {/* Floating geometric particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              z: Math.random() * -500
            }}
            animate={{ 
              y: ["-20%", "120%"],
              rotateX: [0, 360],
              rotateY: [0, 360],
              rotateZ: [0, 360]
            }}
            transition={{ 
              duration: 15 + Math.random() * 25, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 1.5
            }}
            className="absolute w-4 h-4 glass rounded-sm opacity-20 blur-[1px] transform preserve-3d"
          />
        ))}
      </div>
    </>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/5 ${isScrolled ? 'py-4 glass' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Left Links */}
        <div className="hidden md:flex items-center gap-10 flex-1">
          {['Works', 'Services'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-white-off text-[10px] font-black tracking-[0.3em] uppercase hover:text-white transition-colors relative group"
            >
              {item === 'Works' ? 'Cases' : item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Center Logo */}
        <a href="#" className="flex items-center gap-2 group flex-none">
          <span className="text-2xl font-black italic tracking-tighter text-white uppercase flex items-center">
            CLOUT<span className="text-brand-primary mx-2">IQ</span>.
          </span>
        </a>

        {/* Right Links */}
        <div className="hidden md:flex items-center gap-10 flex-1 justify-end">
          {['Founder', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-white-off text-[10px] font-black tracking-[0.3em] uppercase hover:text-white transition-colors relative group"
            >
              {item === 'Founder' ? 'Team' : item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-bg-dark flex flex-col p-10 md:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
                CLOUT<span className="text-brand-primary">IQ</span>
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white bg-white/5 p-3 rounded-full">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-10 text-center">
              {['Works', 'Services', 'Founder', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-6xl font-display italic font-black text-white uppercase tracking-tighter hover:text-brand-primary transition-colors"
                >
                  {item === 'Works' ? 'Cases' : item === 'Founder' ? 'Team' : item}
                </a>
              ))}
            </div>
            <div className="mt-auto">
               <a href="https://wa.me/918017801739" target="_blank" rel="noopener noreferrer" className="w-full bg-[#22c55e] text-white py-6 rounded-3xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-4">
                 Book A Call <MessageCircle />
               </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema)
  });
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null, msg: string }>({ type: null, msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: EnquiryFormData) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setFormStatus({ type: null, msg: '' });
    
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
        {
          name: data.name,
          brandName: data.brandName,
          phone: data.phone,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
      );
      
      setFormStatus({ type: 'success', msg: 'Message sent successfully. We will be in touch.' });
      toast.success('Your enquiry has been sent successfully!');
      
      // Construct WhatsApp message
      const message = `*New Agency Enquiry*%0A%0A*Name:* ${encodeURIComponent(data.name)}%0A*Brand:* ${encodeURIComponent(data.brandName)}%0A*Phone:* ${encodeURIComponent(data.phone)}`;
      const whatsappUrl = `https://wa.me/918017801739?text=${message}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');
      
      reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus({ type: 'error', msg: 'Failed to connect to server. Please try again.' });
      toast.error('Failed to send enquiry. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    { title: "Social Media Handling", desc: "End-to-end content creation, scheduling, and community management. We own your social presence so you can focus on business.", icon: <Users className="w-5 h-5" /> },
    { title: "Content for Brands", desc: "Viral-ready visuals, reels, and copy crafted to stop the scroll, build community, and convert followers into buyers at scale.", icon: <Zap className="w-5 h-5" /> },
    { title: "Portfolio Development", desc: "Curating your life and business into a high-authority digital resume that commands respect and high-ticket clients.", icon: <Layout className="w-5 h-5" /> },
  ];

  return (
    <div id="home" className="min-h-screen relative overflow-hidden bg-bg-dark font-sans selection:bg-brand-primary selection:text-white">
      <Toaster position="top-center" toastOptions={{ style: { background: '#111', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <ThreeBackground />
      <CursorFollower />
      <Crosshairs />
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen pt-40 md:pt-64 pb-20 px-6 max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="w-full relative"
        >
          {/* Asymmetrical Decorative Element */}
          <div className="absolute -left-20 top-0 w-40 h-1 bg-brand-primary/20 rotate-45 hidden xl:block" />
          <div className="absolute -right-20 bottom-0 w-40 h-1 bg-brand-secondary/20 rotate-45 hidden xl:block" />
          
          <div className="relative mb-20 inline-block perspective-2000 w-full">
             {/* Floating iridescent cube simulation with refined 3D transform */}
             <motion.div 
               animate={{ 
                 rotateY: [0, 360],
                 rotateX: [0, 15, -15, 0],
                 y: [0, -40, 10, 0],
                 z: [0, 100, -50, 0]
               }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -top-48 left-1/2 -translate-x-1/2 w-48 h-48 md:w-80 md:h-80 glass-3d rounded-3xl flex items-center justify-center opacity-40 preserve-3d shadow-[0_0_150px_rgba(79,70,229,0.2)]"
             >
                <div className="w-1/2 h-1/2 iridescent-glow blur-[60px] transform translateZ(50px) shadow-[inset_0_0_50px_white]" />
             </motion.div>

             <h1 className="text-[12vw] md:text-[11rem] font-display font-black leading-[0.75] tracking-tighter uppercase relative z-10 transform preserve-3d text-center md:text-left">
                <motion.span 
                  animate={{ translateZ: [0, 60, 0], x: [0, -20, 0], rotateY: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="block relative arty-border-tr pr-12 inline-block md:block italic"
                >
                  <span className="absolute -left-16 top-0 text-[1.5vw] text-brand-primary opacity-40 hidden md:block font-mono tracking-widest uppercase not-italic">/ SRC // 01</span>
                  THE SOCIAL
                </motion.span>
                <div className="flex flex-col md:flex-row items-center md:items-baseline gap-4 md:gap-8">
                  <span className="text-stroke block text-[15vw] md:text-[14rem] transform translateZ(100px) arty-border-bl pl-12 font-editorial italic lowercase tracking-normal">web</span>
                  <motion.span 
                    animate={{ rotate: [0, 10, -5, 0], y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="text-brand-primary text-2xl md:text-5xl font-black not-italic block mb-8 relative"
                  >
                    // PRODUCTION
                    <div className="absolute -right-12 -bottom-4 w-24 h-[1px] bg-brand-primary/40 hidden md:block" />
                    <span className="absolute -right-40 top-0 text-[10px] font-mono text-white/20 hidden lg:block tracking-[0.5em]">L-INDEX: 884</span>
                  </motion.span>
                </div>
                <span className="block md:ml-[10%] relative transform translateZ(40px) italic">
                  AGENCY
                  <div className="absolute -bottom-4 right-0 w-1/2 h-1 bg-brand-primary/40 hidden md:block" />
                  <div className="absolute -top-12 right-[10%] text-[10px] tracking-[1em] text-white/10 hidden lg:block not-italic">EST.2025 // [ CLOUT_IQ ]</div>
                </span>
             </h1>
          </div>

          <div className="max-w-xl md:ml-auto md:text-right mb-16 relative">
             <div className="absolute -top-10 -right-10 w-20 h-20 border border-white/5 rounded-full hidden md:block" />
             <p className="text-white-off/60 text-base md:text-xl italic leading-relaxed">
              Unlock your digital potential with CloutIQ. We offer bespoke solutions in web development, digital marketing, and creative design to elevate your online presence and drive measurable results.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-6 mb-24">
            <a href="#services" className="bg-white text-black px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]">
              Choose Services <ArrowUpRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="border border-white/20 hover:border-white/40 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all glass">
              Initiate Scale
            </a>
          </div>

          <div className="w-full border-y border-white/5 py-10 overflow-hidden hidden md:block">
            <div className="marquee flex gap-20 text-[10px] font-black uppercase tracking-[0.5em] text-white/20">
              <span>Viral Content Production</span>
              <span>•</span>
              <span>Growth Frameworks</span>
              <span>•</span>
              <span>Brand Authority</span>
              <span>•</span>
              <span>Digital Legacy</span>
              <span>•</span>
              <span>Viral Content Production</span>
              <span>•</span>
              <span>Growth Frameworks</span>
              <span>•</span>
              <span>Brand Authority</span>
              <span>•</span>
              <span>Digital Legacy</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="founder" className="py-40 md:py-64 px-6 max-w-7xl mx-auto relative z-10 border-t border-white/5 arty-dot-grid">
        <div className="grid lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-12 xl:col-span-7 reveal vis">
             <div className="flex items-center gap-4 mb-12">
               <div className="w-20 h-[1px] bg-brand-primary/30" />
               <span className="text-brand-primary text-[10px] font-black uppercase tracking-[0.5em] italic">The Vision</span>
              <span className="absolute -right-20 top-0 text-[10px] font-mono text-white/10 hidden lg:block tracking-[0.5em] rotate-90">ID: VIS-900</span>
             </div>
             <h2 className="text-6xl md:text-9xl font-display font-black italic uppercase mb-16 tracking-tighter leading-[0.85]">
               CRAFTING <br /><motion.span 
                  animate={{ skewX: [0, -10, 0], x: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="text-stroke inline-block"
                >LEGACY</motion.span> <br />DIGITAL.
             </h2>
             <div className="max-w-xl space-y-8">
               <p className="text-white-off/50 text-xl md:text-2xl italic leading-relaxed font-light">
                 CloutIQ is a forward-thinking growth agency dedicated to transforming your digital vision into a market-dominating reality. 
               </p>
               <p className="text-white-off/30 text-base md:text-lg italic leading-relaxed">
                 We don't just build presence; we engineer authority. With a focus on high-octane creativity and strategic precision, we specialize in creating bespoke frameworks that capture global audiences and drive compounding results.
               </p>
             </div>
             <div className="mt-20">
               <a href="#contact" className="inline-flex items-center gap-6 group">
                 <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-primary transition-all duration-500 overflow-hidden relative">
                    <ArrowUpRight className="w-6 h-6 group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <span className="text-white font-black uppercase tracking-[0.3em] text-xs">Learn Strategy</span>
               </a>
             </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-5 relative hidden xl:block">
            {/* Artistic abstraction for the right side */}
            <div className="relative aspect-square">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 border border-white/5 rounded-full"
               />
               <motion.div 
                 animate={{ rotate: -360 }}
                 transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-12 border border-brand-primary/10 rounded-full"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1 h-64 bg-gradient-to-b from-transparent via-brand-primary/40 to-transparent rotate-45" />
                  <div className="w-1 h-64 bg-gradient-to-b from-transparent via-brand-secondary/40 to-transparent -rotate-45" />
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 iridescent-glow opacity-10 blur-[80px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Artsy Intersection */}
      <div className="relative h-64 md:h-96 w-full pointer-events-none -mt-32 -mb-32 z-20 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl px-6 grid grid-cols-12">
          <div className="col-start-2 col-span-2 hidden md:block">
            <motion.div 
              animate={{ height: [0, 400], opacity: [0, 0.2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="w-[1px] bg-white mx-auto"
            />
          </div>
          <div className="col-start-10 col-span-2 hidden md:block">
            <motion.div 
              animate={{ height: [0, 400], opacity: [0, 0.2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 2 }}
              className="w-[1px] bg-brand-primary mx-auto"
            />
          </div>
        </div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 skew-y-12" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-primary/10 -skew-y-12" />
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-40 px-6 max-w-7xl mx-auto relative z-10 border-t border-white/5 bg-black/20">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-end mb-16 md:mb-24 reveal vis">
          <div>
            <h2 className="text-6xl md:text-9xl font-display font-black leading-none italic uppercase">
              OUR <br/><span className="text-transparent text-stroke">SERVICES</span>
            </h2>
            <p className="mt-8 md:mt-10 text-white-off/50 max-w-sm italic border-l-2 border-brand-primary pl-6 md:pl-8 py-3 leading-relaxed text-sm">
              Engineered to transform your brand from an option into a necessity. No fluff, just pure market force.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/5 perspective-2000 bg-black/40">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ 
                backgroundColor: 'rgba(255,255,255,0.03)',
                rotateX: 8,
                rotateY: i === 0 ? 10 : i === 2 ? -10 : 0,
                z: 100,
                scale: 1.05
              }}
              className={`p-12 md:p-20 flex flex-col items-start group min-h-[550px] border-white/5 relative overflow-hidden preserve-3d transition-all duration-700 shadow-2xl ${i < 2 ? 'md:border-r' : ''}`}
            >
              {/* Decorative elements based on image */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              {i === 0 && <div className="absolute left-8 top-1/2 w-4 h-4 bg-white rounded-full opacity-60 transform translateZ(40px) shadow-[0_0_30px_white]" />}
              {i === 1 && (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute right-12 bottom-12 w-32 h-32 border border-white/5 rounded-full transform translateZ(-30px)" 
                />
              )}
              {i === 2 && <div className="absolute left-12 bottom-12 w-40 h-40 bg-brand-primary/10 blur-[80px] rounded-full transform translateZ(-20px)" />}

              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-primary/15 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all mb-14 shadow-inner relative z-10 transform translateZ(100px) arty-border-tr pr-4 pt-4">
                {s.icon}
              </div>
              <h3 className="text-4xl md:text-5xl font-black italic uppercase mb-8 tracking-tighter leading-[0.85] relative z-10 transform translateZ(80px) group-hover:translate-x-4 transition-transform text-glow">{s.title}</h3>
              <p className="text-white-off/50 text-base md:text-lg leading-relaxed mb-12 italic relative z-10 transform translateZ(60px) font-light">
                {s.desc}
              </p>
              
              <div className="mt-auto relative z-10 transform translateZ(90px) w-full flex items-center justify-between">
                 <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all group-hover:scale-110">
                    <ArrowUpRight className="w-6 h-6" />
                 </div>
                 <span className="text-[10px] font-mono tracking-[0.4em] opacity-0 group-hover:opacity-40 transition-opacity uppercase italic">Discovery Phase // 0{i+1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio / Our Works Section */}
      <section id="works" className="py-24 md:py-40 px-6 max-w-7xl mx-auto relative z-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8 relative">
          {/* Abstract shape overlap */}
          <div className="absolute -left-40 top-10 w-96 h-96 border-[1px] border-white/5 rounded-full pointer-events-none hidden lg:block mix-blend-difference" />
          <h2 className="text-7xl md:text-[8rem] font-display font-black leading-none italic uppercase tracking-tighter relative z-10">
            OUR <span className="text-white font-editorial lowercase tracking-normal">works</span>
          </h2>
          <a href="#contact" className="text-white-off text-[10px] font-black uppercase tracking-[0.3em] border-b border-white-off/30 pb-2 hover:text-white transition-all flex items-center gap-3 relative z-10">
            SEE ALL CASES <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 perspective-1000">
          {/* Work Card 1: E-Commerce */}
          <motion.div 
            whileHover={{ 
              y: -15,
              rotateY: 5,
              rotateX: -2,
              z: 30
            }}
            className="group relative h-[500px] md:h-[700px] rounded-[40px] overflow-hidden bg-gradient-to-br from-[#0c1425] to-[#050912] border border-white/5 flex flex-col items-center justify-center text-center p-10 preserve-3d transition-all duration-700 cursor-pointer"
          >
            <div className="absolute inset-0 grid-pattern opacity-5" />
            
            {/* Planet Graphic simulation */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12 preserve-3d">
               <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-indigo-500/30 rounded-full scale-110"
               />
               <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-indigo-400/20 rounded-full scale-125"
               />
               <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl opacity-20" />
               <div className="absolute inset-[25%] bg-gradient-to-br from-purple-600 to-pink-500 rounded-full shadow-[0_0_80px_rgba(168,85,247,0.5)] transform translateZ(50px)" />
               
               {/* Orbital circle */}
               <motion.div 
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 w-16 h-16 border border-white/20 rounded-full glass transform translateZ(70px)"
               />
            </div>

            <div className="relative z-10 flex items-center gap-4 transform translateZ(40px)">
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white/90">E-Commerce Brand / SEO & GBP</h3>
              <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-30 transform translateZ(20px)">
               <div className="w-4 h-4 rounded-full bg-[#fce7d2]" />
            </div>
          </motion.div>

          {/* Work Card 2: Startup */}
          <motion.div 
            whileHover={{ 
              y: -15,
              rotateY: -5,
              rotateX: -2,
              z: 30
            }}
            className="group relative h-[500px] md:h-[700px] rounded-[40px] overflow-hidden bg-gradient-to-br from-[#120821] to-[#080410] border border-white/5 flex flex-col items-center justify-center text-center p-10 preserve-3d transition-all duration-700 cursor-pointer"
          >
            <div className="absolute inset-0 grid-pattern opacity-5" />
            
            {/* Professional Animated Emblem */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12 flex items-center justify-center preserve-3d">
               <motion.div 
                animate={{ 
                  rotate: [0, 90, 180, 270, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="relative w-48 h-48 border-[10px] border-indigo-500/40 rounded-xl transform translateZ(60px) flex items-center justify-center"
               >
                 <motion.div 
                   animate={{ rotate: [0, -360] }}
                   transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                   className="w-1/2 h-1/2 border-4 border-white/20 rounded-full"
                 />
               </motion.div>
               
               {/* Background glows */}
               <div className="absolute w-40 h-40 bg-indigo-600/20 blur-[80px] rounded-full top-[10%] left-[10%]" />
               <div className="absolute w-32 h-32 bg-brand-secondary/10 blur-[60px] rounded-full bottom-[20%] right-[10%]" />
            </div>

            <div className="relative z-10 flex items-center gap-4 transform translateZ(40px)">
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white/90">Startup / Social Media</h3>
              <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-40 px-6 max-w-5xl mx-auto relative z-10 overflow-hidden">
        {/* Editorial Numbering / Decoration */}
        <div className="absolute top-0 right-0 text-[20rem] font-display font-black italic text-white/5 leading-none select-none -z-10 translate-x-1/4 -translate-y-1/4">
          FAQ
        </div>

        <div className="grid md:grid-cols-12 gap-12 mb-16 md:mb-20">
          <div className="md:col-span-8 relative">
            <h2 className="text-6xl md:text-9xl font-display font-black leading-[0.8] italic uppercase mb-6 tracking-tighter text-glow">
              Common <br/>
              <span className="text-transparent text-stroke outline-shadow font-editorial lowercase tracking-normal">Queries</span>
            </h2>
            <div className="absolute -left-20 top-1/2 w-40 h-[1px] bg-brand-primary/20 -rotate-45 hidden 2xl:block" />
          </div>
          <div className="md:col-span-4 flex items-end justify-end">
            <p className="text-white-off/40 text-[10px] uppercase tracking-[0.3em] font-bold text-right border-l border-brand-primary pl-6 py-2">
              Everything you need to know about the scale mission.
            </p>
          </div>
        </div>

        <div className="space-y-0 border-t border-white/10">
          {[
            {
              q: "What is CloutIQ's main focus?",
              a: "We specialize in aggressive 10x growth for brands. This involves a full-stack approach: dominating local SEO (GBP), mastering technical SEO, and building a high-authority social presence that converts."
            },
            {
              q: "How long does it take to see results?",
              a: "While SEO is a long-term game, our 'Launch Fast' framework typically gets your first campaigns live within 7 days. Most clients see significant shifts in engagement and local rankings within the first 30-60 days."
            },
            {
              q: "Do you work with international clients?",
              a: "Absolutely. While we are headquartered in Kolkata, we operate as a global agency. We've successfully scaled brands across North America, Europe, and Asia."
            },
            {
              q: "What makes CloutIQ different from others?",
              a: "Most agencies focus on metrics like 'likes'. We focus on 'Power'. We integrate smart strategy with creative execution to ensure your brand doesn't just exist, but dominates its niche."
            },
            {
              q: "Can I customize my growth plan?",
              a: "Yes. Every brand's DNA is unique. After your initial inquiry, our strategists craft a custom blueprint tailored specifically to your market position and goals."
            }
          ].map((faq, i) => (
            <motion.div 
              key={i} 
              initial={false}
              className="group border-b border-white/5"
            >
              <details className="cursor-pointer transition-all">
                <summary className="py-10 flex items-center justify-between list-none">
                  <div className="flex items-center gap-8 md:gap-16">
                    <span className="text-brand-primary font-black italic text-sm md:text-base opacity-40 group-hover:opacity-100 transition-opacity">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter group-hover:translate-x-4 transition-transform">{faq.q}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
                  </div>
                </summary>
                <div className="pb-12 md:pl-[120px] max-w-2xl">
                  <p className="text-white-off/50 text-lg md:text-xl leading-relaxed italic border-l-2 border-brand-primary/20 pl-8">
                    {faq.a}
                  </p>
                </div>
              </details>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-40 px-6 max-w-7xl mx-auto relative z-10 mb-10 md:mb-20 arty-dot-grid">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-center">
          <div className="lg:col-span-12 xl:col-span-7">
            <h2 className="text-5xl sm:text-7xl md:text-[11rem] font-display font-black leading-[0.75] tracking-tighter italic uppercase mb-12 md:mb-16 relative">
               <span className="absolute -top-12 -left-20 text-[10px] font-mono text-white/5 hidden lg:block tracking-[1em] rotate-90">TX: RECV</span>
              LET'S <br/>
              <span className="text-brand-primary text-glow font-editorial lowercase tracking-normal">scale</span> <br/>
              YOUR <br/>
              BRAND
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-[10px] md:text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] italic border-t border-white/10 pt-10 md:pt-16">
              <div className="group cursor-default">
                <span className="block text-gray-400 mb-2 group-hover:text-brand-primary transition-colors">HQ</span>
                KOLKATA / GLOBAL
              </div>
              <div className="group cursor-default">
                <span className="block text-gray-400 mb-2 group-hover:text-brand-primary transition-colors">EST.</span>
                2025 CLOUT IQ
              </div>
              <div className="group cursor-default">
                <span className="block text-gray-400 mb-2 group-hover:text-brand-primary transition-colors">EMAIL</span>
                cloutiqagency@gmail.com
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-5 perspective-1000">
            <motion.div 
               whileHover={{ 
                 rotateX: 2, 
                 rotateY: -2,
                 z: 20
               }}
               className="bg-[#f8f8f8] p-8 md:p-14 rounded-[32px] md:rounded-[48px] flex flex-col relative z-20 overflow-hidden group/form shadow-2xl preserve-3d transition-all duration-700 arty-border-tr arty-border-bl"
            >
               {/* Subtle background pattern for off-white form */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
               <div className="absolute -right-16 top-1/2 w-64 h-8 bg-black opacity-5 rotate-90 flex gap-1 pointer-events-none">
                 {[...Array(20)].map((_, i) => <div key={i} className="h-full bg-black" style={{ width: Math.random() * 8 + 1 + 'px' }} />)}
               </div>
               
               <div className="relative z-10">
                 <h3 className="text-4xl md:text-6xl font-black italic italics mb-4 md:mb-6 tracking-tighter uppercase text-black">Launch <span className="text-brand-primary font-editorial lowercase tracking-normal">Blueprint</span></h3>
                 <p className="text-gray-500 text-xs md:text-sm mb-10 md:mb-12 italic leading-relaxed max-w-sm">
                   Share your vision. Our elite strategists will craft your custom scale framework within 24 hours.
                 </p>
               </div>

               <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 md:space-y-10 relative z-10">
                <div className="relative group/input">
                  <label className="text-[10px] uppercase font-black text-gray-400 block mb-3 tracking-widest italic group-focus-within/input:text-brand-primary transition-colors">Full Name</label>
                  <input 
                    {...register('name')}
                    type="text" 
                    placeholder="Enter full name" 
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-primary transition-all outline-none font-bold text-xl text-black placeholder:text-gray-200"
                  />
                  {errors.name && <span className="text-brand-primary text-[10px] mt-2 block font-black uppercase italic tracking-wider">{errors.name.message}</span>}
                </div>

                <div className="relative group/input">
                  <label className="text-[10px] uppercase font-black text-gray-400 block mb-3 tracking-widest italic group-focus-within/input:text-brand-primary transition-colors">Brand Name</label>
                  <input 
                    {...register('brandName')}
                    type="text" 
                    placeholder="Company or Personal Brand" 
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-primary transition-all outline-none font-bold text-xl text-black placeholder:text-gray-200"
                  />
                  {errors.brandName && <span className="text-brand-primary text-[10px] mt-2 block font-black uppercase italic tracking-wider">{errors.brandName.message}</span>}
                </div>

                <div className="relative group/input">
                  <label className="text-[10px] uppercase font-black text-gray-400 block mb-3 tracking-widest italic group-focus-within/input:text-brand-primary transition-colors">Phone Number</label>
                  <input 
                    {...register('phone')}
                    type="tel" 
                    placeholder="Incl. Country Code" 
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-primary transition-all outline-none font-bold text-xl text-black placeholder:text-gray-200"
                  />
                  {errors.phone && <span className="text-brand-primary text-[10px] mt-2 block font-black uppercase italic tracking-wider">{errors.phone.message}</span>}
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-7 rounded-[22px] font-black uppercase tracking-[0.2em] mt-10 hover:bg-brand-primary hover:scale-[1.02] transform transition-all active:scale-95 shadow-xl disabled:opacity-50 flex items-center justify-center gap-4 group/btn overflow-hidden relative"
                >
                  <span className="relative z-10">{isSubmitting ? "TRANSMITTING..." : "Initiate Growth"}</span>
                  <ChevronRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-2 transition-transform" />
                </button>

                {formStatus.type && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-6 rounded-2xl text-center text-[10px] font-black uppercase tracking-widest border ${formStatus.type === 'success' ? 'bg-brand-primary/10 border-brand-primary/20 text-brand-primary' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}
                  >
                    {formStatus.msg}
                  </motion.div>
                )}
               </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 relative z-10 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="flex items-center gap-5">
            <span className="text-4xl font-display font-black tracking-tighter italics uppercase">CLOUT<span className="text-brand-primary">IQ</span></span>
      <div className="absolute -bottom-8 left-0 text-[8px] font-mono text-white/20 whitespace-nowrap hidden lg:block uppercase tracking-widest">
        LAT: 22.5726° N // LONG: 88.3639° E
      </div>
            <div className="h-0.5 w-16 bg-white/5" />
            <span className="text-[10px] uppercase tracking-[0.6em] text-white/20 font-black italic">Limitless Scale Only</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex gap-6">
              <a 
                href="https://www.linkedin.com/in/sohan-kundu-6b012b315" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:text-brand-primary transition-all hover:scale-110 shadow-xl group/soc"
              >
                <Linkedin className="w-5 h-5 group-hover/soc:fill-brand-primary/20" />
              </a>
              <a 
                href="https://www.instagram.com/cloutiq.agency?igsh=MXUyMWNvMGRmczExdw%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:text-brand-primary transition-all hover:scale-110 shadow-xl group/soc"
              >
                <Instagram className="w-5 h-5 group-hover/soc:fill-brand-primary/20" />
              </a>
              <a 
                href="mailto:cloutiqagency@gmail.com" 
                className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:text-brand-primary transition-all hover:scale-110 shadow-xl group/soc"
              >
                <Mail className="w-5 h-5 group-hover/soc:fill-brand-primary/20" />
              </a>
            </div>

            <div className="flex gap-10 font-black text-[10px] uppercase tracking-[0.4em] text-white/30 italic">
              <a href="#services" className="hover:text-brand-primary transition-colors">Services</a>
              <a href="#home" className="hover:text-brand-primary transition-colors">Hero</a>
              <a href="#contact" className="hover:text-brand-primary transition-colors">Inquire</a>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/10 font-bold mb-2">Designed for Domestic Domination</p>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-black italic">© 2025 CLOUTIQ AGENCY</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp fixed link as requested */}
      <a 
        href="https://wa.me/918017801739" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-[60] group"
      >
        <div className="w-14 h-14 md:w-18 md:h-18 bg-[#22c55e] text-white rounded-[18px] md:rounded-[24px] flex items-center justify-center shadow-[0_20px_50px_rgba(34,197,94,0.4)] hover:scale-110 md:hover:-translate-y-3 transition-all duration-500 group relative">
          <MessageCircle className="w-6 h-6 md:w-10 md:h-10" strokeWidth={3} />
          {/* Pulse Effect */}
          <div className="absolute inset-0 bg-[#22c55e] rounded-[18px] md:rounded-[24px] animate-ping opacity-20" />
          <span className="absolute right-full mr-4 md:mr-8 bg-white text-black px-4 md:px-8 py-2 md:py-4 rounded-xl md:rounded-3xl text-[10px] font-black uppercase tracking-[0.3em] italic opacity-0 group-hover:opacity-100 translate-x-12 group-hover:translate-x-0 transition-all shadow-[0_30px_60px_rgba(0,0,0,0.4)] pointer-events-none whitespace-nowrap hidden md:block">
            Talk to us Now
          </span>
        </div>
      </a>
    </div>
  );
}
