import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CountdownTimer } from './components/CountdownTimer';
import { TicketCard, Ticket } from './components/TicketCard';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Car, 
  Ticket as TicketIcon,
  Smartphone,
  ChevronDown,
  ChevronLeft, ChevronRight,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  ArrowRight,
  Lock,
  Star,
  Flame,
  Users,
  Music,
  X,
  Play,
  Volume2,
  VolumeX,
  SkipForward
} from 'lucide-react';

import gang from './assets/gang.jpeg';
import gangVideo from './assets/gang.mp4';
import interviewVideo from './assets/interview.mp4';
import concertVideo from './assets/concert.mp4';
import beatVideo from './assets/beat.mp4';
import gang2 from './assets/gang2.jpg';
import gang3 from './assets/gang3.jpg';
import gang4 from './assets/gang4.jpg';
import gang5 from './assets/gang5.jpg';
import gang6 from './assets/gang6.jpg';
import gang7 from './assets/gang7.jpg';
import ticketImg from './assets/ticket.jpg';

// Données des tickets
const TICKETS_DATA: Ticket[] = [
  {
    id: 'standard',
    category: 'ACCÈS GÉNÉRAL',
    badge: 'ACCÈS GÉNÉRAL',
    badgeColor: 'standard',
    name: 'Standard',
    price: 5000,
    priceDisplay: '5 000 FCFA',
    advantages: ['Accès général fosse', 'Accès au site dès 16h', 'Ambiance festival'],
    availablePercent: 40,
    remaining: 280,
    maxPerOrder: 10
  },
  {
    id: 'premium',
    category: 'PLUS POPULAIRE',
    badge: 'PLUS POPULAIRE',
    badgeColor: 'popular',
    name: 'Premium',
    price: 15000,
    priceDisplay: '15 000 FCFA',
    advantages: ['Zone Premium', 'Accès prioritaire', 'Vue optimale', 'Espace dédié'],
    availablePercent: 60,
    remaining: 420,
    maxPerOrder: 8,
    isPopular: true
  },
  {
    id: 'vip',
    category: 'VIP',
    badge: 'VIP',
    badgeColor: 'vip',
    name: 'VIP',
    price: 50000,
    priceDisplay: '50 000 FCFA',
    advantages: ['Carrés VIP', 'Accès backstage partiel', 'Rencontre artiste', 'Catering inclus'],
    availablePercent: 25,
    remaining: 45,
    maxPerOrder: 6
  },
  {
    id: 'carre-or',
    category: 'EXCLUSIF',
    badge: '⭐ EXCLUSIF',
    badgeColor: 'exclusive',
    name: 'Carré Or',
    price: 100000,
    priceDisplay: '100 000 FCFA',
    advantages: ['Placement front-row', 'Backstage complet', 'Accueil VIP', 'Table réservée', 'Sécurité dédiée'],
    availablePercent: 10,
    remaining: 8,
    maxPerOrder: 4
  }
];

const FAQ_DATA = [
  { question: 'Comment recevoir mon billet après achat ?', answer: 'Votre billet sera envoyé immédiatement par email sous forme de QR code.' },
  { question: 'Les billets sont-ils remboursables ?', answer: 'Les billets ne sont pas remboursables, mais ils sont transférables.' },
  { question: 'Peut-on acheter plusieurs catégories ?', answer: 'Oui, vous pouvez combiner plusieurs catégories de billets.' },
  { question: 'Y a-t-il un dress code pour le Carré Or ?', answer: 'Une tenue correcte et élégante est recommandée.' },
  { question: 'Comment accéder au Meet & Greet ?', answer: 'Les détails vous seront communiqués par email 48h avant.' },
  { question: 'Que faire si mon QR code ne fonctionne pas ?', answer: 'Présentez votre pièce d\'identité et votre email.' },
  { question: 'Puis-je offrir un billet en cadeau ?', answer: 'Absolument ! Vous pouvez transférer le billet après l\'achat.' },
  { question: 'Y aura-t-il d\'autres artistes ?', answer: 'Oui, la programmation complète sera annoncée.' }
];

// ==================== COMPOSANTS ====================

const VideoSplash = ({ onComplete }: { onComplete: () => void }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleEnded = () => setTimeout(onComplete, 500);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.play();

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-black"
    >
      <video
        ref={videoRef}
        src={gangVideo}
        className="absolute inset-0 w-full h-full object-cover"
        muted={isMuted}
        playsInline
        autoPlay
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl">
            <span className="text-white">10 ANS</span><br />
            <span className="bg-gradient-to-r from-white to-[#B50C00] bg-clip-text text-transparent">DU GANG</span>
          </h1>
          <p className="mt-4 text-[#738694] text-sm">VANO BABY · CONCERT LIVE</p>
        </motion.div>

        <div className="w-[300px] h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#B50C00] to-[#FF4D4D]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[#738694]">{Math.round(progress)}%</p>

        <p className="mt-8 text-sm text-[#738694]">Préparez-vous pour une expérience unique...</p>

        <div className="absolute bottom-8 flex gap-4">
          <button
            onClick={() => { if (videoRef.current) videoRef.current.muted = !isMuted; setIsMuted(!isMuted); }}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button
            onClick={onComplete}
            className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm flex items-center gap-2 hover:bg-white/20"
          >
            <SkipForward className="w-4 h-4" /> Passer
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-0.5 h-0.5 rounded-full bg-[#B50C00]/30"
        style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
        animate={{ y: [0, -40, 0], opacity: [0, 0.4, 0] }}
        transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
      />
    ))}
  </div>
);

const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => (
  <span className="inline-block">
    {text.split('').map((char, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay + index * 0.03, duration: 0.4 }}
        className="inline-block"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    ))}
  </span>
);

// ==================== COMPOSANT PRINCIPAL ====================
function App() {
  // ========== ÉTATS PRINCIPAUX ==========
  const [showMainContent, setShowMainContent] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<{ src: string; title: string } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showTicketSplash, setShowTicketSplash] = useState(true);
  const [showTickets, setShowTickets] = useState(false);
  const [ticketQuantities, setTicketQuantities] = useState<Record<string, number>>({
    standard: 0, premium: 0, vip: 0, 'carre-or': 0
  });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const timerStarted = useRef(false);

  // ========== REFS ==========
  const heroRef = useRef(null);
  const artistRef = useRef(null);
  const ticketsRef = useRef(null);
  const hypeRef = useRef(null);
  const accessRef = useRef(null);
  const faqRef = useRef(null);

  // ========== INVIEW ==========
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.2 });
  const isArtistInView = useInView(artistRef, { once: true, amount: 0.2 });
  const isTicketsInView = useInView(ticketsRef, { once: true, amount: 0.2 });
  const isHypeInView = useInView(hypeRef, { once: true, amount: 0.2 });
  const isAccessInView = useInView(accessRef, { once: true, amount: 0.2 });
  const isFaqInView = useInView(faqRef, { once: true, amount: 0.2 });

  // ========== SCROLL ==========
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  // ========== CARROUSEL ARTISTE ==========
  const artistImages = [gang2, gang3, gang4, gang5, gang6, gang7];

  const getImageAnimation = (index: number) => {
    const animations = [
      { initial: { opacity: 0, scale: 1.1 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.9 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      { initial: { opacity: 0, x: -60 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 60 }, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
      { initial: { opacity: 0, x: 60 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -60 }, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
      { initial: { opacity: 0, scale: 0.8, rotate: -5 }, animate: { opacity: 1, scale: 1, rotate: 0 }, exit: { opacity: 0, scale: 0.8, rotate: 5 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      { initial: { opacity: 0, rotateX: 90, y: 50 }, animate: { opacity: 1, rotateX: 0, y: 0 }, exit: { opacity: 0, rotateX: -90, y: -50 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      { initial: { opacity: 0, skewX: 15, x: -30 }, animate: { opacity: 1, skewX: 0, x: 0 }, exit: { opacity: 0, skewX: -15, x: 30 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    ];
    return animations[index % animations.length];
  };

  // Auto-défilement du carrousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % artistImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % artistImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + artistImages.length) % artistImages.length);

  // ========== TIMER POUR LA BILLETTERIE ==========
  useEffect(() => {
    if (isTicketsInView && !timerStarted.current) {
      timerStarted.current = true;
      const timer = setTimeout(() => {
        setShowTicketSplash(false);
        setShowTickets(true);
      }, 2000); // 2 secondes
      return () => clearTimeout(timer);
    }
  }, [isTicketsInView]);

  // ========== CALCULS TICKETS ==========
  const totalTickets = useMemo(
    () => Object.values(ticketQuantities).reduce((sum, q) => sum + q, 0),
    [ticketQuantities]
  );
  const totalPrice = useMemo(
    () => TICKETS_DATA.reduce((sum, ticket) => sum + (ticketQuantities[ticket.id] || 0) * ticket.price, 0),
    [ticketQuantities]
  );

  // ========== SIDE EFFECTS ==========
  useEffect(() => {
    document.body.style.overflow = showMainContent ? 'auto' : 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, [showMainContent]);

  // ========== FONCTIONS UTILITAIRES ==========
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // ========== RENDU ==========
  return (
    <>
      <AnimatePresence>
        {!showMainContent && <VideoSplash onComplete={() => setShowMainContent(true)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showMainContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen bg-[#0B0E16]"
          >
            <Navbar />

            <motion.div
              className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-gradient-to-r from-[#B50C00] via-[#FF4D4D] to-[#B50C00]"
              style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
            />

            {/* ==================== SECTION HERO ==================== */}
            <motion.section
              ref={heroRef}
              id="event"
              className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24"
              style={{ opacity: heroOpacity, scale: heroScale }}
            >
              <FloatingParticles />
              <div className="absolute inset-0">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
                  transition={{ duration: 12, repeat: Infinity }}
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1609758190534-af4b69d1352e?w=1600')`,
                    filter: 'grayscale(100%) brightness(0.5)',
                  }}
                />
                <motion.img
                  src={gang}
                  alt="Gang"
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.8, 0.6] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/5 backdrop-blur-sm border border-[#B50C00]/30 text-[#B50C00] text-xs uppercase"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B50C00] animate-pulse" />
                  ÉVÉNEMENT OFFICIEL · BÉNIN · 2026
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  className="font-display text-7xl md:text-8xl lg:text-9xl text-white leading-none"
                >
                  10 ANS
                </motion.h1>
                <motion.h1
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1 }}
                  className="font-display text-7xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-white to-[#B50C00] leading-none"
                >
                  DU GANG
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isHeroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.2 }}
                  className="mt-6 text-[#738694] text-lg tracking-wider uppercase"
                >
                  VANO BABY · CONCERT LIVE
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isHeroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap justify-center gap-6 mt-8 text-[#738694] font-mono text-sm"
                >
                  {[
                    { icon: Calendar, text: '04 AVRIL 2026' },
                    { icon: MapPin, text: 'MAJESTIC DE WOLOGUÈDÈ' },
                    { icon: Clock, text: '16H' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <item.icon className="w-4 h-4 text-[#B50C00]" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 }}
                  className="mt-12"
                >
                  <CountdownTimer />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isHeroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 }}
                  className="mt-12"
                >
                  <motion.button
                    onClick={() => scrollToSection('tickets')}
                    className="group relative px-10 py-4 bg-[#B50C00] text-white rounded-lg font-bold uppercase tracking-wider overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      RÉSERVER MES BILLETS
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 0.2 }}
                    />
                  </motion.button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isHeroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center gap-6 mt-16 text-xs text-[#738694]"
                >
                  {[
                    { icon: TicketIcon, text: '+2 400 billets' },
                    { icon: Star, text: '5 ans d\'expérience' },
                    { icon: Flame, text: 'Sold out prévu' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <item.icon className="w-3 h-3 text-[#B50C00]" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.section>

            {/* ARTIST SECTION avec carrousel et animations uniques pour 6 images */}
            <motion.section
              ref={artistRef}
              id="artist"
              className="relative py-20 md:py-32 overflow-hidden"
              style={{ background: '#0B0E16' }}
              onHoverStart={() => setHoveredSection('artist')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <FloatingParticles />
              
              {/* Animated background lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="100%"
                  stroke="rgba(181, 12, 0, 0.1)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={isArtistInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 2, delay: 0.5 }}
                />
                <motion.line
                  x1="100%"
                  y1="0"
                  x2="0"
                  y2="100%"
                  stroke="rgba(181, 12, 0, 0.1)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={isArtistInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 2, delay: 0.7 }}
                />
              </svg>

              <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                  {/* Image Column avec carrousel */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={isArtistInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                    style={{ perspective: 1000 }}
                  >
                    {/* Decorative Line animée */}
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-20 -ml-6"
                      style={{ background: '#B50C00' }}
                      initial={{ height: 0 }}
                      animate={isArtistInView ? { height: 80 } : {}}
                      transition={{ duration: 1, delay: 0.3 }}
                    />

                    <motion.div
                      className="relative rounded-3xl overflow-hidden"
                      whileHover={{ rotateY: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentImageIndex}
                          src={artistImages[currentImageIndex]}
                          alt={`Vano Baby ${currentImageIndex + 1}`}
                          className="w-full h-[500px] object-cover"
                          initial={getImageAnimation(currentImageIndex).initial}
                          animate={getImageAnimation(currentImageIndex).animate}
                          exit={getImageAnimation(currentImageIndex).exit}
                          transition={getImageAnimation(currentImageIndex).transition}
                        />
                      </AnimatePresence>

                      {/* Overlay gradient animé */}
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(180deg, transparent 60%, rgba(181, 12, 0, 0.2) 100%)',
                        }}
                        animate={{
                          opacity: hoveredSection === 'artist' ? 0.8 : 0.2,
                        }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Badge flottant */}
                      <motion.div
                        className="absolute bottom-6 left-6 px-4 py-2 rounded-full text-xs uppercase tracking-wider z-10"
                        style={{
                          background: 'rgba(11, 14, 22, 0.8)',
                          backdropFilter: 'blur(24px)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          fontFamily: 'var(--font-mono)',
                          color: '#738694'
                        }}
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      >
                        <motion.span
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          ●
                        </motion.span>
                        {' Depuis 2016 · Cotonou, Bénin'}
                      </motion.div>

                      {/* Contrôles de navigation */}
                      <div className="absolute bottom-6 right-6 flex gap-2 z-10">
                        <button
                          onClick={prevImage}
                          className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#B50C00] transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4 text-white" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#B50C00] transition-colors"
                        >
                          <ChevronRight className="w-4 h-4 text-white" />
                        </button>
                      </div>

                      {/* Indicateurs de pagination */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {artistImages.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              idx === currentImageIndex
                                ? 'w-6 bg-[#B50C00]'
                                : 'bg-white/50 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Text Column - inchangée */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={isArtistInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  >
                    <motion.div
                      className="text-xs uppercase tracking-[0.2em] mb-6"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: '#B50C00'
                      }}
                      animate={{
                        letterSpacing: hoveredSection === 'artist' ? '0.3em' : '0.2em',
                      }}
                    >
                      L'ARTISTE
                    </motion.div>

                    <h2
                      className="text-4xl md:text-5xl lg:text-6xl mb-8"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: '#FFFFFF',
                        lineHeight: 1.1
                      }}
                    >
                      <AnimatedText text="Vano Baby," delay={0.3} /><br />
                      <AnimatedText text="une décennie à la tête du Gang" delay={0.6} />
                    </h2>

                    <motion.div
                      className="space-y-4 mb-12 text-base leading-relaxed"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: '#738694'
                      }}
                    >
                      {[
                        "Depuis ses débuts en 2016, Vano Baby a su imposer son style unique sur la scène musicale béninoise. Avec des textes percutants et une énergie scénique incomparable, il a conquis le cœur de milliers de fans.",
                        "Ce concert célèbre 10 années de succès, de collaborations mémorables et d'une fidélité indéfectible à son gang. Une soirée historique qui marquera les esprits.",
                        "Attendez-vous à une performance exceptionnelle, des surprises exclusives et une ambiance électrique qui fera vibrer le Majestic de Wologuèdè comme jamais auparavant."
                      ].map((paragraph, index) => (
                        <motion.p
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={isArtistInView ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                          whileHover={{ x: 10, color: '#FFFFFF' }}
                        >
                          {paragraph}
                        </motion.p>
                      ))}
                    </motion.div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8">
                      {[
                        { value: '10+', label: 'Années de carrière', icon: Music },
                        { value: '50K+', label: 'Fans fidèles', icon: Users },
                        { value: '1', label: 'Nuit inoubliable', icon: Star }
                      ].map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                          <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isArtistInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                            className="text-center md:text-left"
                          >
                            <motion.div
                              className="flex items-center gap-2 mb-2 justify-center md:justify-start"
                              animate={{
                                rotate: hoveredSection === 'artist' ? [0, 360] : 0,
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <Icon className="w-5 h-5" style={{ color: '#B50C00' }} />
                            </motion.div>
                            <motion.div
                              className="text-4xl md:text-5xl mb-2"
                              style={{
                                fontFamily: 'var(--font-display)',
                                color: '#B50C00'
                              }}
                              animate={{
                                scale: hoveredSection === 'artist' ? [1, 1.2, 1] : 1,
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              {stat.value}
                            </motion.div>
                            <div
                              className="text-sm uppercase tracking-wider"
                              style={{
                                fontFamily: 'var(--font-body)',
                                color: '#526371'
                              }}
                            >
                              {stat.label}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>

            {/* ==================== SECTION BILLETTERIE ==================== */}
            <motion.section
              ref={ticketsRef}
              id="tickets"
              className="relative py-32 bg-[#0D1019]"
              onHoverStart={() => setHoveredSection('tickets')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <FloatingParticles />
              <div className="max-w-7xl mx-auto px-6">
                {/* Header toujours visible */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isTicketsInView ? { opacity: 1, y: 0 } : {}}
                  className="text-center mb-16"
                >
                  <div className="text-[#B50C00] font-mono text-sm uppercase tracking-wider mb-4">BILLETTERIE</div>
                  <h2 className="font-display text-4xl md:text-5xl text-white">Choisis Ton Expérience</h2>
                </motion.div>

                {/* Écran de chargement avec l'image ticket.jpg */}
                <AnimatePresence mode="wait">
                  {showTicketSplash && (
                    <motion.div
                      key="splash"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center justify-center min-h-[500px]"
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.05, 1],
                          rotate: [0, 2, -2, 0]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="relative"
                      >
                        <img
                          src={ticketImg}
                          alt="Ticket"
                          className="w-64 md:w-96 rounded-2xl shadow-2xl"
                        />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"
                          animate={{ opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      </motion.div>
                      
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 text-[#738694] text-sm"
                      >
                        Préparez votre expérience...
                      </motion.p>

                      {/* Barre de progression */}
                      <div className="w-64 mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#B50C00] to-[#FF4D4D] rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 5, ease: "linear" }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-[#738694]">5 secondes</p>
                    </motion.div>
                  )}

                  {/* Grille des billets (apparaît après 5s) */}
                  {showTickets && (
                    <motion.div
                      key="tickets"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {TICKETS_DATA.map((ticket, index) => (
                          <motion.div
                            key={ticket.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <TicketCard
                              ticket={ticket}
                              quantity={ticketQuantities[ticket.id]}
                              onQuantityChange={(id, qty) => setTicketQuantities(prev => ({ ...prev, [id]: qty }))}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {totalTickets > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 50 }}
                      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl"
                    >
                      <div className="bg-[#0B0E16]/95 backdrop-blur-lg border border-white/10 rounded-2xl p-4 shadow-2xl">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <TicketIcon className="w-5 h-5 text-[#B50C00]" />
                            <span className="text-sm text-[#738694]">{totalTickets} billet{totalTickets > 1 ? 's' : ''}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-[#738694]">TOTAL</div>
                            <div className="text-xl font-mono text-white">{totalPrice.toLocaleString()} FCFA</div>
                          </div>
                          <button className="px-6 py-2 bg-[#B50C00] text-white rounded-lg text-sm font-bold uppercase">
                            Réserver
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.section>

            {/* ==================== SECTION HYPE AVEC VIDÉOS ==================== */}
            <motion.section
              ref={hypeRef}
              className="relative py-32 bg-[#0B0E16]"
              onHoverStart={() => setHoveredSection('hype')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <FloatingParticles />
 
              <motion.div
                className="absolute top-0 left-0 w-96 h-96 rounded-full bg-gradient-to-r from-[#B50C00]/10 to-transparent blur-3xl"
                animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-l from-[#B50C00]/10 to-transparent blur-3xl"
                animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
              />

              <div className="relative z-10 max-w-7xl mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isHypeInView ? { opacity: 1, y: 0 } : {}}
                  className="text-center mb-16"
                >
                  <div className="text-[#B50C00] font-mono text-sm uppercase tracking-wider mb-4">L'EXPÉRIENCE</div>
                  <h2 className="font-display text-4xl md:text-5xl text-white">Une nuit gravée dans l'histoire</h2>
                  <p className="mt-4 text-[#738694] max-w-2xl mx-auto">
                    Revivez l'énergie incroyable des concerts précédents et préparez-vous pour une soirée inoubliable
                  </p>
                </motion.div>

                {/* Grille de vidéos */}
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { src: interviewVideo, title: "Interview Exclusive", desc: "Vano Baby se confie sur 10 ans de carrière" },
                    { src: concertVideo, title: "Live Concert", desc: "Les meilleurs moments du concert anniversaire" },
                    { src: beatVideo, title: "Beat Making", desc: "Dans les coulisses de la création musicale" }
                  ].map((video, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={isHypeInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="relative rounded-2xl overflow-hidden h-80 group cursor-pointer"
                      onClick={() => setSelectedVideo({ src: video.src, title: video.title })}
                    >
                      <video
                        src={video.src}
                        className="w-full h-full object-cover"
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      <motion.div
                        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ opacity: 1 }}
                      >
                        <motion.div
                          className="flex flex-col items-center gap-3"
                          initial={{ scale: 0.8 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <div className="w-16 h-16 rounded-full bg-[#B50C00] flex items-center justify-center">
                            <Play className="w-8 h-8 text-white ml-1" />
                          </div>
                          <span className="text-white font-bold uppercase tracking-wider text-sm">Voir plus</span>
                        </motion.div>
                      </motion.div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-lg">{video.title}</h3>
                        <p className="text-[#738694] text-sm">{video.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Marquee */}
                <motion.div
                  className="overflow-hidden py-6 rounded-xl bg-[#0D1019] border border-white/10 mt-12"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    animate={{ x: [0, -2000] }}
                    transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                    className="flex whitespace-nowrap gap-12"
                    whileHover={{ animationPlayState: 'paused' }}
                  >
                    {[...Array(20)].map((_, i) => (
                      <span key={i} className="text-[#B50C00] font-mono text-sm uppercase">
                        10 ANS DU GANG · VANO BABY · 04 AVRIL 2026 · MAJESTIC DE WOLOGUÈDÈ · COTONOU · BÉNIN ·
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </motion.section>

            {/* ACCESS SECTION avec carte interactive */}
            <motion.section
              ref={accessRef}
              id="access"
              className="relative py-20 md:py-32 overflow-hidden"
              style={{ background: '#0D1019' }}
              onHoverStart={() => setHoveredSection('access')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <FloatingParticles />

              <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                  {/* Info Column */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={isAccessInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7 }}
                  >
                    <motion.div
                      className="text-xs uppercase tracking-[0.2em] mb-6"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: '#B50C00'
                      }}
                      animate={{
                        letterSpacing: hoveredSection === 'access' ? '0.3em' : '0.2em',
                      }}
                    >
                      INFOS PRATIQUES
                    </motion.div>
                    
                    <h2
                      className="text-4xl md:text-6xl mb-12"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: '#FFFFFF'
                      }}
                    >
                      <AnimatedText text="Tout ce qu'il" delay={0.2} /><br />
                      <AnimatedText text="faut savoir" delay={0.5} />
                    </h2>

                    <div className="space-y-6">
                      {[
                        {
                          icon: MapPin,
                          title: 'Lieu',
                          content: 'Majestic de Wologuèdè (ex Canal Olympia Wologuèdè)\nCotonou, Bénin'
                        },
                        {
                          icon: Calendar,
                          title: 'Date & Heure',
                          content: 'Samedi 04 Avril 2026\nOuverture des portes à 16h00'
                        },
                        {
                          icon: Car,
                          title: 'Accès',
                          content: 'Parking disponible sur place\nTransports en commun à proximité'
                        },
                        {
                          icon: TicketIcon,
                          title: 'Retrait billets',
                          content: 'QR Code envoyé par email\nPrésentez-le directement à l\'entrée'
                        },
                        {
                          icon: Smartphone,
                          title: 'Règles',
                          content: 'Pas d\'enregistrement professionnel\nTenue correcte recommandée pour VIP'
                        }
                      ].map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isAccessInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                            whileHover={{ 
                              scale: 1.02,
                              x: 10,
                              borderColor: '#B50C00',
                            }}
                            className="p-6 rounded-xl cursor-pointer"
                            style={{
                              background: 'rgba(255, 255, 255, 0.04)',
                              backdropFilter: 'blur(24px)',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                            }}
                          >
                            <div className="flex gap-4">
                              <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                style={{ color: '#B50C00' }}
                              >
                                <Icon className="w-5 h-5" />
                              </motion.div>
                              <div>
                                <h3
                                  className="text-lg mb-2"
                                  style={{
                                    fontFamily: 'var(--font-body)',
                                    fontWeight: 700,
                                    color: '#FFFFFF'
                                  }}
                                >
                                  {item.title}
                                </h3>
                                <motion.p
                                  className="text-sm whitespace-pre-line"
                                  style={{
                                    fontFamily: 'var(--font-body)',
                                    color: '#738694'
                                  }}
                                  animate={{
                                    y: hoveredSection === 'access' ? [0, -2, 0] : 0,
                                  }}
                                >
                                  {item.content}
                                </motion.p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Map Column avec carte interactive */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={isAccessInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    whileHover={{ 
                      scale: 1.02,
                      rotateY: 5,
                    }}
                    className="relative rounded-3xl overflow-hidden h-[600px] group"
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      perspective: 1000,
                    }}
                  >
                    {/* Carte interactive OpenStreetMap */}
                    <iframe
                      src="https://www.openstreetmap.org/export/embed.html?bbox=2.380%2C6.400%2C2.420%2C6.420&layer=mapnik&marker=6.410%2C2.400"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title="Carte Majestic de Wologuèdè"
                      className="w-full h-full"
                    />
                    
                    {/* Overlay gradient pour améliorer la lisibilité */}
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    {/* Badge animé avec coordonnées */}
                    <motion.div
                      className="absolute top-6 left-6 px-4 py-2 rounded-full z-10"
                      style={{
                        background: 'rgba(11, 14, 22, 0.9)',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: '#B50C00',
                        textTransform: 'uppercase'
                      }}
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ●
                      </motion.span>
                      {' MAJESTIC DE WOLOGUÈDÈ · COTONOU'}
                    </motion.div>

                    {/* Bouton pour ouvrir dans Google Maps */}
                    <motion.a
                      href="https://maps.google.com/?q=Majestic+de+Wologuèdè+Cotonou+Bénin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-6 right-6 px-4 py-2 rounded-full z-10 flex items-center gap-2"
                      style={{
                        background: 'rgba(181, 12, 0, 0.9)',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: '#FFFFFF',
                      }}
                      whileHover={{ scale: 1.05, background: '#B50C00' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MapPin className="w-4 h-4" />
                      Ouvrir dans Google Maps
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.a>

                    {/* Badge d'information supplémentaire */}
                    <motion.div
                      className="absolute bottom-6 left-6 px-3 py-1.5 rounded-full z-10"
                      style={{
                        background: 'rgba(11, 14, 22, 0.8)',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: '#738694',
                      }}
                      animate={{
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      📍 Accès facile · Parking à proximité
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.section>

            {/* ==================== SECTION FAQ ==================== */}
            <motion.section
              ref={faqRef}
              className="relative py-32 bg-[#0B0E16]"
            >
              <FloatingParticles />

              <div className="max-w-3xl mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-16"
                >
                  <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
                    <AnimatedText text="Questions" delay={0.2} /><br />
                    <AnimatedText text="fréquentes" delay={0.5} />
                  </h2>
                  <p className="text-[#738694]">Cliquez sur une question pour voir la réponse</p>
                </motion.div>

                <div className="space-y-4">
                  {FAQ_DATA.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.05, duration: 0.5 }}
                      className="rounded-xl overflow-hidden"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {/* Question - Bouton qui ouvre le modal */}
                      <motion.button
                        onClick={() => setOpenFaqIndex(index)} // Ouvre le modal pour cette question
                        className="w-full px-6 py-5 flex justify-between items-center text-left group"
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <span 
                          className="text-white font-medium text-base md:text-lg pr-4"
                          style={{
                            fontFamily: 'var(--font-body)',
                          }}
                        >
                          {faq.question}
                        </span>
                        
                        <motion.div
                          className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-[#B50C00]/20 transition-colors"
                        >
                          <ChevronDown className="w-5 h-5 text-[#B50C00]" />
                        </motion.div>
                      </motion.button>
                    </motion.div>
                  ))}
                </div>

                {/* Section contact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                  className="mt-12 text-center"
                >
                  <p className="text-[#738694] text-sm">
                    Vous n'avez pas trouvé votre réponse ?
                    <button className="ml-2 text-[#B50C00] hover:text-[#FF4D4D] transition-colors font-medium">
                      Contactez-nous
                    </button>
                  </p>
                </motion.div>
              </div>
            </motion.section>

            {/* Modal pour afficher la réponse */}
            <AnimatePresence>
              {openFaqIndex !== null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                  onClick={() => setOpenFaqIndex(null)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-2xl bg-[#0B0E16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* En-tête du modal */}
                    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-[#B50C00]/10 to-transparent">
                      <h3 className="text-white font-display text-xl md:text-2xl pr-8">
                        {FAQ_DATA[openFaqIndex]?.question}
                      </h3>
                      <button
                        onClick={() => setOpenFaqIndex(null)}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B50C00]/20 transition-colors"
                      >
                        <X className="w-5 h-5 text-white" />
                      </button>
                    </div>

                    {/* Corps du modal avec la réponse */}
                    <div className="p-6">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[#738694] leading-relaxed text-base md:text-lg"
                      >
                        {FAQ_DATA[openFaqIndex]?.answer}
                      </motion.div>
                    </div>

                    {/* Pied de page avec bouton de fermeture */}
                    <div className="p-6 pt-0 flex justify-end">
                      <button
                        onClick={() => setOpenFaqIndex(null)}
                        className="px-6 py-2 rounded-lg bg-[#B50C00] text-white text-sm font-bold uppercase tracking-wider hover:bg-[#B50C00]/80 transition-colors"
                      >
                        Fermer
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* FOOTER amélioré avec animations */}
            <motion.footer
              className="relative py-20 border-t overflow-hidden"
              style={{
                background: '#080A10',
                borderColor: 'rgba(255, 255, 255, 0.06)'
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <FloatingParticles />

              {/* Animated lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="100%"
                  stroke="rgba(181, 12, 0, 0.05)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 2 }}
                />
              </svg>

              <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                  {/* Brand avec animations */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.div
                      className="text-2xl mb-3 flex items-center gap-2 cursor-pointer group"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: '#FFFFFF'
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      VANO BABY
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#B50C00' }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [1, 0.5, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>
                    <motion.p
                      className="text-sm mb-6"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: '#526371'
                      }}
                      animate={{
                        x: [0, -2, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                    >
                      10 ans du Gang — L'histoire continue.
                    </motion.p>
                    
                    {/* Social Links avec animations */}
                    <div className="flex items-center gap-4">
                      {[
                        { Icon: Instagram, label: 'Instagram' },
                        { Icon: Facebook, label: 'Facebook' },
                        { Icon: Youtube, label: 'YouTube' },
                        { Icon: Twitter, label: 'Twitter' }
                      ].map(({ Icon, label }, index) => (
                        <motion.a
                          key={label}
                          href="#"
                          className="w-10 h-10 rounded-full flex items-center justify-center relative overflow-hidden group"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: '#738694'
                          }}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                          whileHover={{ 
                            scale: 1.2,
                            color: '#FFFFFF',
                            borderColor: '#B50C00',
                          }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {/* Ripple effect */}
                          <motion.span
                            className="absolute inset-0 bg-[#B50C00]"
                            initial={{ scale: 0, opacity: 0 }}
                            whileHover={{ scale: 2, opacity: 0.2 }}
                            transition={{ duration: 0.3 }}
                            style={{ borderRadius: 'inherit' }}
                          />
                          
                          {/* Icon avec rotation au hover */}
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <Icon className="w-4 h-4 relative z-10" />
                          </motion.div>

                          {/* Tooltip au hover */}
                          <motion.span
                            className="absolute -top-8 text-xs bg-[#B50C00] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap"
                            initial={{ y: 10 }}
                            whileHover={{ y: 0 }}
                          >
                            {label}
                          </motion.span>
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>

                  {/* Links avec animations */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <motion.h3
                      className="text-sm uppercase tracking-wider mb-4"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: '#738694'
                      }}
                      animate={{
                        x: [0, -3, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                    >
                      Liens
                    </motion.h3>
                    <div className="space-y-2">
                      {['Mentions légales', 'CGV', 'Contact', 'Presse'].map((link, index) => (
                        <motion.a
                          key={link}
                          href="#"
                          className="block text-sm transition-colors relative group overflow-hidden"
                          style={{
                            fontFamily: 'var(--font-body)',
                            color: '#526371'
                          }}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          whileHover={{ 
                            x: 10,
                            color: '#FFFFFF',
                          }}
                        >
                          <span className="relative z-10">{link}</span>
                          
                          {/* Ligne animée */}
                          <motion.span
                            className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B50C00]"
                            whileHover={{ width: '100%' }}
                            transition={{ duration: 0.3 }}
                          />
                          
                          {/* Background hover */}
                          <motion.span
                            className="absolute inset-0 bg-[#B50C00] opacity-0 group-hover:opacity-10"
                            style={{ borderRadius: '4px' }}
                          />
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>

                  {/* Security Badge avec animations */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    <motion.div
                      className="p-6 rounded-xl relative overflow-hidden group"
                      style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        borderColor: '#B50C00',
                      }}
                    >
                      {/* Animated background */}
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.1), transparent)',
                        }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      />

                      <div className="relative">
                        <motion.div
                          className="flex items-center gap-2 mb-3"
                          animate={{
                            y: [0, -2, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        >
                          <motion.div
                            animate={{
                              rotate: [0, 360, 0],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                            }}
                          >
                            <Lock className="w-5 h-5" style={{ color: '#B50C00' }} />
                          </motion.div>
                          <span
                            className="text-sm uppercase tracking-wider"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              color: '#FFFFFF'
                            }}
                          >
                            Paiements sécurisés
                          </span>
                        </motion.div>
                        <motion.p
                          className="text-xs"
                          style={{
                            fontFamily: 'var(--font-body)',
                            color: '#526371'
                          }}
                          animate={{
                            opacity: [0.7, 1, 0.7],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        >
                          Billetterie officielle · Transactions 100% sécurisées
                        </motion.p>
                      </div>

                      {/* Hover effect border */}
                      <motion.div
                        className="absolute inset-0 border-2 border-[#B50C00] rounded-xl opacity-0 group-hover:opacity-100"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Copyright avec animation */}
                <motion.div
                  className="pt-8 border-t text-center text-xs"
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.06)',
                    fontFamily: 'var(--font-mono)',
                    color: '#526371'
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  <motion.span
                    animate={{
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    © 2026 Vano Baby. Tous droits réservés. Billet numérique officiel.
                  </motion.span>
                </motion.div>
              </div>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal vidéo */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl bg-black rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#B50C00] transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute top-4 left-4 z-10">
                <h3 className="text-white font-bold text-xl">{selectedVideo.title}</h3>
                <p className="text-[#738694] text-sm">Vano Baby · 10 ans du Gang</p>
              </div>

              <video
                src={selectedVideo.src}
                className="w-full h-auto max-h-[80vh] object-contain"
                controls
                autoPlay
                playsInline
              />

              <div className="p-4 bg-gradient-to-t from-black to-transparent">
                <p className="text-[#738694] text-sm">
                  {selectedVideo.title === "Interview Exclusive" && "Vano Baby revient sur 10 ans de carrière, ses inspirations et ses projets futurs."}
                  {selectedVideo.title === "Live Concert" && "Extrait du concert exceptionnel qui a réuni plus de 15 000 fans au Majestic de Wologuèdè."}
                  {selectedVideo.title === "Beat Making" && "Découvrez les coulisses de la création des beats qui font danser tout le Bénin."}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
    
  );
}

export default App;