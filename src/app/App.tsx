import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react';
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
  Mic2,
  Sparkles,
  Gift,
  Shield,
  ChevronRight
} from 'lucide-react';
import gang from './assets/gang.jpeg';

const TICKETS_DATA: Ticket[] = [
  {
    id: 'standard',
    category: 'ACCÈS GÉNÉRAL',
    badge: 'ACCÈS GÉNÉRAL',
    badgeColor: 'standard',
    name: 'Standard',
    price: 5000,
    priceDisplay: '5 000 FCFA',
    advantages: [
      'Accès général fosse',
      'Accès au site dès 16h',
      'Ambiance festival'
    ],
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
    advantages: [
      'Zone Premium',
      'Accès prioritaire',
      'Vue optimale',
      'Espace dédié'
    ],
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
    advantages: [
      'Carrés VIP',
      'Accès backstage partiel',
      'Rencontre artiste',
      'Catering inclus'
    ],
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
    advantages: [
      'Placement front-row',
      'Backstage complet',
      'Accueil VIP',
      'Table réservée',
      'Sécurité dédiée'
    ],
    availablePercent: 10,
    remaining: 8,
    maxPerOrder: 4
  }
];

const FAQ_DATA = [
  {
    question: 'Comment recevoir mon billet après achat ?',
    answer: 'Votre billet sera envoyé immédiatement par email sous forme de QR code. Vous pourrez également le télécharger depuis votre compte.'
  },
  {
    question: 'Les billets sont-ils remboursables ?',
    answer: 'Les billets ne sont pas remboursables, mais ils sont transférables. Vous pouvez céder votre billet à une autre personne via votre espace client.'
  },
  {
    question: 'Peut-on acheter plusieurs catégories en une seule commande ?',
    answer: 'Oui, vous pouvez combiner plusieurs catégories de billets dans une même commande.'
  },
  {
    question: 'Y a-t-il un dress code pour le Carré Or ?',
    answer: 'Une tenue correcte et élégante est recommandée pour le Carré Or. Pas de short, tongs ou vêtements sportifs.'
  },
  {
    question: 'Comment accéder au Meet & Greet (VIP / Carré Or) ?',
    answer: 'Les détails vous seront communiqués par email 48h avant l\'événement avec l\'horaire exact et le lieu de rendez-vous.'
  },
  {
    question: 'Que faire si mon QR code ne fonctionne pas à l\'entrée ?',
    answer: 'Présentez votre pièce d\'identité et votre email de confirmation. Notre équipe sur place pourra vous assister.'
  },
  {
    question: 'Puis-je offrir un billet en cadeau ?',
    answer: 'Absolument ! Vous pouvez transférer le billet au nom de la personne de votre choix après l\'achat.'
  },
  {
    question: 'Y aura-t-il d\'autres artistes en première partie ?',
    answer: 'Oui, plusieurs artistes invités seront présents. La programmation complète sera annoncée prochainement.'
  }
];

// Composant pour les particules animées
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: `rgba(181, 12, 0, ${Math.random() * 0.3})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 0.5, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// Composant pour le texte animé
const AnimatedText = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
  return (
    <span className="inline-block">
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: delay + index * 0.03,
            duration: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

function App() {
  const [ticketQuantities, setTicketQuantities] = useState<Record<string, number>>({
    standard: 0,
    premium: 0,
    vip: 0,
    'carre-or': 0
  });

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  
  const heroRef = useRef(null);
  const artistRef = useRef(null);
  const ticketsRef = useRef(null);
  const hypeRef = useRef(null);
  const accessRef = useRef(null);
  const faqRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const isArtistInView = useInView(artistRef, { once: true, amount: 0.3 });
  const isTicketsInView = useInView(ticketsRef, { once: true, amount: 0.3 });
  const isHypeInView = useInView(hypeRef, { once: true, amount: 0.3 });
  const isAccessInView = useInView(accessRef, { once: true, amount: 0.3 });
  const isFaqInView = useInView(faqRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const handleQuantityChange = (id: string, quantity: number) => {
    setTicketQuantities(prev => ({ ...prev, [id]: quantity }));
  };

  const totalTickets = Object.values(ticketQuantities).reduce((sum, q) => sum + q, 0);
  const totalPrice = TICKETS_DATA.reduce((sum, ticket) => {
    return sum + (ticketQuantities[ticket.id] || 0) * ticket.price;
  }, 0);

  useEffect(() => {
    setShowOrderSummary(totalTickets > 0);
  }, [totalTickets]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#0B0E16' }}>
      <Navbar />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: '0%',
          background: 'linear-gradient(90deg, #B50C00, #FF4D4D, #B50C00)',
          boxShadow: '0 0 20px rgba(181, 12, 0, 0.5)',
        }}
      />

    {/* HERO SECTION */}
<motion.section
  ref={heroRef}
  id="event"
  className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24"
  style={{
    background: 'linear-gradient(180deg, rgba(26, 10, 10, 0.8) 0%, #0B0E16 100%)',
    opacity: heroOpacity,
    scale: heroScale,
  }}
>
  <FloatingParticles />

  {/* Conteneur pour les images animées */}
  <div className="absolute inset-0 overflow-hidden">
    {/* Image Unsplash avec effet de parallaxe et fondu */}
    <motion.div
      className="absolute inset-0"
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.4, 0.3],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1609758190534-af4b69d1352e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFsZSUyMGFydGlzdCUyMHJhcHBlciUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZSUyMHN0YWdlJTIwcmVkJTIwbGlnaHRzfGVufDF8fHx8MTc3Mzc0OTk0OHww&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'grayscale(100%) brightness(0.6)',
      }}
    />

    {/* Image gang.png avec effets avancés */}
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Effet de glitch sur l'image gang */}
      <motion.div
        className="relative w-full h-full"
        animate={{
          x: [0, -10, 10, -5, 5, 0],
          y: [0, 5, -5, 3, -3, 0],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 5,
        }}
      >
        {/* Image principale */}
        <motion.img
          src={gang}
          alt="Gang"
          className="absolute inset-0 w-full h-full object-cover"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.6, 0.8, 0.6],
            filter: [
              'brightness(0.8) contrast(1.2)',
              'brightness(1) contrast(1.4)',
              'brightness(0.8) contrast(1.2)',
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Effet de duplication pour le glitch */}
        <motion.img
          src={gang}
          alt="Gang Glitch 1"
          className="absolute inset-0 w-full h-full object-cover mix-blend-screen"
          style={{
            filter: 'hue-rotate(90deg) brightness(1.5)',
          }}
          animate={{
            x: [0, 15, -15, 0],
            y: [0, -10, 10, 0],
            opacity: [0, 0.3, 0.3, 0],
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />

        {/* Effet de duplication 2 pour le glitch */}
        <motion.img
          src={gang}
          alt="Gang Glitch 2"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
          style={{
            filter: 'hue-rotate(-90deg) brightness(0.8)',
          }}
          animate={{
            x: [0, -15, 15, 0],
            y: [0, 10, -10, 0],
            opacity: [0, 0.3, 0.3, 0],
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
            repeatDelay: 3,
            delay: 0.15,
          }}
        />
      </motion.div>
    </motion.div>

    {/* Effet de lumière volumatrique */}
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(181, 12, 0, 0.2) 0%, transparent 60%)',
        mixBlendMode: 'overlay',
      }}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  </div>
  
  {/* Animated Red Glow avec particules */}
  <motion.div
    className="absolute inset-0 pointer-events-none"
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.2, 0.4, 0.2],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    style={{
      background: 'radial-gradient(circle at 50% 50%, rgba(181, 12, 0, 0.4) 0%, transparent 70%)'
    }}
  />

  {/* Effet de lignes de scan */}
  <motion.div
    className="absolute inset-0 pointer-events-none"
    style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(181, 12, 0, 0.03) 2px, rgba(181, 12, 0, 0.03) 4px)',
      backgroundSize: '100% 4px',
    }}
    animate={{
      backgroundPosition: ['0px 0px', '0px 100px'],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "linear",
    }}
  />

  {/* Effet de vignette */}
  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
    }}
  />

  <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 text-center">
    {/* Animated Badge avec effet de pulse */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ 
        scale: 1.05, 
        boxShadow: '0 0 30px rgba(181, 12, 0, 0.3)',
        borderColor: '#B50C00',
      }}
      className="inline-block mb-8 px-6 py-2.5 rounded-full cursor-pointer mt-4 md:mt-0 relative overflow-hidden group"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(181, 12, 0, 0.4)',
        backdropFilter: 'blur(24px)',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#B50C00',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }}
    >
      {/* Effet de lumière sur le badge */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      <motion.span
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🔴
      </motion.span>
      {' ÉVÉNEMENT OFFICIEL · BÉNIN · 2026'}
    </motion.div>

    {/* Main Title avec effet 3D et apparition progressive */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.4, duration: 1, type: "spring", stiffness: 100 }}
      style={{
        perspective: 1000,
      }}
    >
      <motion.h1
        className="text-7xl md:text-9xl lg:text-[160px] mb-2 relative"
        style={{
          fontFamily: 'var(--font-display)',
          color: '#FFFFFF',
          lineHeight: 0.9,
          textTransform: 'uppercase',
          rotateX: 20,
          textShadow: '0 0 30px rgba(181, 12, 0, 0.3)',
        }}
        animate={{
          rotateX: [20, 0, 20],
          y: [0, -10, 0],
          textShadow: [
            '0 0 30px rgba(181, 12, 0, 0.3)',
            '0 0 60px rgba(181, 12, 0, 0.6)',
            '0 0 30px rgba(181, 12, 0, 0.3)',
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        10 ANS
      </motion.h1>
      
      <motion.h1
        className="text-7xl md:text-9xl lg:text-[160px] mb-6 relative"
        style={{
          fontFamily: 'var(--font-display)',
          background: 'linear-gradient(90deg, #FFFFFF 0%, #B50C00 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 0.9,
          textTransform: 'uppercase'
        }}
        animate={{
          textShadow: [
            '0 0 20px rgba(181, 12, 0, 0.3)',
            '0 0 40px rgba(181, 12, 0, 0.6)',
            '0 0 20px rgba(181, 12, 0, 0.3)',
          ],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        DU GANG
      </motion.h1>
    </motion.div>

    {/* Subtitle with typing effect */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.6, duration: 0.7 }}
      className="mb-12"
    >
      <AnimatedText
        text="VANO BABY · CONCERT LIVE"
        className="text-xl md:text-2xl tracking-[0.2em] uppercase"
        delay={0.6}
      />
    </motion.div>

    {/* Event Info with floating animation */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.8, duration: 0.7 }}
      className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-12"
    >
      {[
        { icon: Calendar, text: '04 AVRIL 2026' },
        { icon: MapPin, text: 'MAJESTIC DE WOLOGUÈDÈ' },
        { icon: Clock, text: 'À PARTIR DE 16H' }
      ].map((item, index) => (
        <motion.div
          key={index}
          className="flex items-center gap-2 relative group"
          style={{
            fontFamily: 'var(--font-mono)',
            color: '#738694',
            textTransform: 'uppercase'
          }}
          whileHover={{ scale: 1.1, color: '#FFFFFF' }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.3,
          }}
        >
          {/* Effet de glow au hover */}
          <motion.div
            className="absolute inset-0 blur-md opacity-0 group-hover:opacity-100"
            style={{
              background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.3), transparent)',
            }}
          />
          
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <item.icon className="w-4 h-4" style={{ color: '#B50C00' }} />
          </motion.div>
          <span className="relative">{item.text}</span>
        </motion.div>
      ))}
    </motion.div>

    {/* Countdown with pulse effect */}
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 1, duration: 0.7 }}
      className="mb-12 relative"
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          boxShadow: [
            '0 0 30px rgba(181, 12, 0, 0.2)',
            '0 0 60px rgba(181, 12, 0, 0.4)',
            '0 0 30px rgba(181, 12, 0, 0.2)',
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        style={{ borderRadius: '32px' }}
      />
      <CountdownTimer />
    </motion.div>

    {/* CTAs avec effets avancés */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 1.2, duration: 0.7 }}
      className="flex flex-col items-center gap-6"
    >
      <motion.button
        onClick={() => scrollToSection('tickets')}
        className="group relative px-14 py-5 rounded-lg uppercase text-base tracking-wider overflow-hidden"
        style={{
          background: '#B50C00',
          color: '#FFFFFF',
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Ripple effect */}
        <motion.span
          className="absolute inset-0 bg-white"
          initial={{ scale: 0, opacity: 0.3 }}
          whileHover={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{ borderRadius: 'inherit' }}
        />
        
        <span className="relative flex items-center gap-2">
          RÉSERVER MES BILLETS
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.span>
        </span>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            boxShadow: '0 0 60px rgba(181, 12, 0, 0.5)',
            borderRadius: 'inherit',
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.button>

      <motion.button
        onClick={() => scrollToSection('artist')}
        className="flex items-center gap-2 text-sm group"
        style={{
          color: '#526371',
          fontFamily: 'var(--font-body)'
        }}
        whileHover={{ color: '#FFFFFF' }}
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="group-hover:text-[#B50C00]"
        >
          ↓
        </motion.span>
        Découvrir
      </motion.button>
    </motion.div>

    {/* Social Proof avec animation de compteur */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={isHeroInView ? { opacity: 1 } : {}}
      transition={{ delay: 1.4, duration: 0.7 }}
      className="mt-16"
    >
      <motion.div
        className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm"
        style={{
          fontFamily: 'var(--font-mono)',
          color: '#526371'
        }}
      >
        {[
          { icon: TicketIcon, text: '+2 400 billets déjà vendus' },
          { icon: Star, text: "5 ans d'expérience live" },
          { icon: Flame, text: 'Sold out prévu' }
        ].map((item, index) => (
          <motion.span
            key={index}
            className="flex items-center gap-2 relative group"
            whileHover={{ scale: 1.1, color: '#FFFFFF' }}
          >
            {/* Petit effet de glow */}
            <motion.div
              className="absolute inset-0 blur-md opacity-0 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.2), transparent)',
              }}
            />
            
            <item.icon className="w-4 h-4 relative" style={{ color: '#B50C00' }} />
            <span className="relative">{item.text}</span>
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  </div>
</motion.section>

      {/* ARTIST SECTION avec animations avancées */}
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
            {/* Image Column avec effet 3D */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isArtistInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02 }}
              className="relative"
              style={{
                perspective: 1000,
              }}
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
                <motion.img
                  src="https://images.unsplash.com/photo-1773592620747-b63734b81740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcmFwcGVyJTIwcG9ydHJhaXQlMjBkcmFtYXRpYyUyMGxpZ2h0aW5nJTIwc3R1ZGlvfGVufDF8fHx8MTc3Mzc0OTk0OXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Vano Baby"
                  className="w-full h-[500px] object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                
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
                  className="absolute bottom-6 left-6 px-4 py-2 rounded-full text-xs uppercase tracking-wider"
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
              </motion.div>
            </motion.div>

            {/* Text Column */}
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

              {/* Stats avec animations de compteur */}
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

      {/* TICKETING SECTION avec animations avancées */}
      <motion.section
        ref={ticketsRef}
        id="tickets"
        className="relative py-20 md:py-32 overflow-hidden"
        style={{
          background: '#0D1019'
        }}
        onHoverStart={() => setHoveredSection('tickets')}
        onHoverEnd={() => setHoveredSection(null)}
      >
        <FloatingParticles />
        
        {/* Animated grid background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <motion.path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(181, 12, 0, 0.1)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={isTicketsInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2 }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Animated Glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(181, 12, 0, 0.15) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isTicketsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16"
          >
            <motion.div
              className="text-xs uppercase tracking-[0.2em] mb-6"
              style={{
                fontFamily: 'var(--font-mono)',
                color: '#B50C00'
              }}
              animate={{
                scale: hoveredSection === 'tickets' ? [1, 1.1, 1] : 1,
              }}
              transition={{ duration: 0.5 }}
            >
              BILLETTERIE
            </motion.div>
            <h2
              className="text-5xl md:text-7xl mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#FFFFFF'
              }}
            >
              <AnimatedText text="Choisis Ton" delay={0.2} /><br />
              <AnimatedText text="Expérience" delay={0.5} />
            </h2>
            <motion.p
              className="text-lg"
              style={{
                fontFamily: 'var(--font-body)',
                color: '#526371'
              }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              {totalTickets} billets sélectionnés · {totalPrice.toLocaleString()} FCFA
            </motion.p>
          </motion.div>

          {/* Tickets Grid avec animations staggered */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {TICKETS_DATA.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isTicketsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
              >
                <TicketCard
                  ticket={ticket}
                  quantity={ticketQuantities[ticket.id]}
                  onQuantityChange={handleQuantityChange}
                />
              </motion.div>
            ))}
          </div>

          {/* Order Summary avec animations */}
          <AnimatePresence>
            {showOrderSummary && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                transition={{ 
                  duration: 0.5, 
                  ease: [0.16, 1, 0.3, 1],
                  type: "spring",
                  stiffness: 200,
                  damping: 20
                }}
                className="sticky bottom-6 rounded-2xl p-6 overflow-hidden"
                style={{
                  background: 'rgba(11, 14, 22, 0.95)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
                }}
              >
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(181, 12, 0, 0.2), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                  {/* Selection avec animation */}
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <TicketIcon className="w-5 h-5" style={{ color: '#B50C00' }} />
                    </motion.div>
                    <div>
                      <div
                        className="text-sm uppercase tracking-wider mb-1"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: '#738694'
                        }}
                      >
                        Ta sélection
                      </div>
                      <div
                        className="text-sm"
                        style={{
                          fontFamily: 'var(--font-body)',
                          color: '#FFFFFF'
                        }}
                      >
                        {Object.entries(ticketQuantities)
                          .filter(([, qty]) => qty > 0)
                          .map(([id, qty]) => {
                            const ticket = TICKETS_DATA.find(t => t.id === id);
                            return `${qty}× ${ticket?.name}`;
                          })
                          .join(', ')}
                      </div>
                    </div>
                  </motion.div>

                  {/* Total avec compteur animé */}
                  <motion.div
                    className="text-center md:text-left"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div
                      className="text-xs uppercase tracking-wider mb-1"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: '#738694'
                      }}
                    >
                      TOTAL
                    </div>
                    <motion.div
                      key={totalPrice}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-3xl relative"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: '#FFFFFF'
                      }}
                    >
                      {totalPrice.toLocaleString()} FCFA
                      <motion.div
                        className="absolute -inset-2"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.2), transparent)',
                        }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* CTA avec effet de pulse */}
                  <motion.button
                    className="group relative px-8 py-4 rounded-lg uppercase text-sm tracking-wider overflow-hidden"
                    style={{
                      background: '#B50C00',
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 700,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(181, 12, 0, 0.3)',
                        '0 0 40px rgba(181, 12, 0, 0.6)',
                        '0 0 20px rgba(181, 12, 0, 0.3)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-white"
                      initial={{ scale: 0, opacity: 0.3 }}
                      whileHover={{ scale: 2, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="relative flex items-center gap-2">
                      Réserver {totalTickets} billet{totalTickets > 1 ? 's' : ''}
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </span>
                  </motion.button>
                </div>

                {/* Security Note avec animation */}
                <motion.div
                  className="mt-4 pt-4 border-t text-xs text-center flex items-center justify-center gap-2"
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.06)',
                    fontFamily: 'var(--font-mono)',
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
                  <Lock className="w-3 h-3" />
                  Paiement 100% sécurisé · Billet envoyé par email
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* HYPE SECTION avec animations */}
      <motion.section
        ref={hypeRef}
        className="relative py-20 md:py-32 overflow-hidden"
        style={{ background: '#0B0E16' }}
        onHoverStart={() => setHoveredSection('hype')}
        onHoverEnd={() => setHoveredSection(null)}
      >
        <FloatingParticles />
        
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.1), transparent)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.1), transparent)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHypeInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <motion.div
              className="text-xs uppercase tracking-[0.2em] mb-6 inline-block"
              style={{
                fontFamily: 'var(--font-mono)',
                color: '#B50C00'
              }}
              animate={{
                rotate: hoveredSection === 'hype' ? [0, 5, -5, 0] : 0,
              }}
              transition={{ duration: 0.5 }}
            >
              L'EXPÉRIENCE
            </motion.div>
            <h2
              className="text-5xl md:text-7xl mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#FFFFFF'
              }}
            >
              <AnimatedText text="Une nuit gravée" delay={0.2} /><br />
              <AnimatedText text="dans l'histoire" delay={0.5} />
            </h2>
            <motion.p
              className="text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: 'var(--font-body)',
                color: '#526371'
              }}
              animate={{
                scale: hoveredSection === 'hype' ? [1, 1.02, 1] : 1,
              }}
              transition={{ duration: 0.5 }}
            >
              Revivez l'énergie incroyable des concerts précédents et préparez-vous pour une soirée inoubliable
            </motion.p>
          </motion.div>

          {/* Images Grid avec effets de hover */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                src: "https://images.unsplash.com/photo-1760965880280-0283c360759f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBsaXZlJTIwbXVzaWMlMjBmZXN0aXZhbCUyMGF0bW9zcGhlcmV8ZW58MXx8fHwxNzczNzQ5OTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "Concert atmosphere"
              },
              {
                src: "https://images.unsplash.com/photo-1713816821443-7c348d0537a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBiYWNrc3RhZ2UlMjBleGNsdXNpdmUlMjB2aXB8ZW58MXx8fHwxNzczNzQ5OTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "VIP Experience"
              }
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isHypeInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: index === 0 ? -5 : 5,
                  z: 50,
                }}
                className="relative rounded-2xl overflow-hidden h-64 md:h-80 group"
                style={{
                  perspective: 1000,
                }}
              >
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(181, 12, 0, 0.3) 100%)'
                  }}
                  animate={{
                    opacity: hoveredSection === 'hype' ? 0.8 : 0.3,
                  }}
                />
                
                {/* Hover overlay avec texte */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'rgba(181, 12, 0, 0.8)',
                  }}
                >
                  <motion.span
                    className="text-white text-lg font-bold"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                  >
                    Voir plus
                  </motion.span>
                </motion.div>
              </motion.div>
            ))}

            {/* Stats Card avec animations */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isHypeInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
              }}
              className="relative rounded-2xl p-8 flex flex-col justify-center h-64 md:h-80 overflow-hidden group"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                perspective: 1000,
              }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(circle at center, rgba(181, 12, 0, 0.1), transparent)',
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />

              <div className="relative">
                <motion.div
                  className="text-6xl mb-4"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#B50C00'
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  15 000
                </motion.div>
                <div
                  className="text-lg mb-4"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: '#FFFFFF'
                  }}
                >
                  personnes déjà mobilisées
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 360, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    >
                      <Star className="w-5 h-5 fill-current" style={{ color: '#B50C00' }} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Marquee amélioré */}
          <motion.div
            className="overflow-hidden py-6 rounded-xl relative group"
            style={{
              background: '#0D1019',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Glow effect on hover */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(181, 12, 0, 0.2), transparent)',
              }}
              animate={{
                opacity: hoveredSection === 'hype' ? 1 : 0,
              }}
            />

            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: 'linear',
                repeatType: "loop",
              }}
              className="flex whitespace-nowrap gap-12"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '14px',
                color: '#B50C00',
                textTransform: 'uppercase'
              }}
              whileHover={{ animationPlayState: 'paused' }}
            >
              {[...Array(20)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                >
                  10 ANS DU GANG · VANO BABY · 04 AVRIL 2026 · MAJESTIC DE WOLOGUÈDÈ · COTONOU · BÉNIN ·
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* ACCESS SECTION avec animations */}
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

            {/* Map Column avec animation 3D */}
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
              {/* Map Placeholder with animated gradient */}
              <motion.div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(11, 14, 22, 0.8) 0%, rgba(13, 16, 25, 0.9) 100%)'
                }}
                animate={{
                  background: [
                    'linear-gradient(135deg, rgba(11, 14, 22, 0.8) 0%, rgba(13, 16, 25, 0.9) 100%)',
                    'linear-gradient(135deg, rgba(26, 10, 10, 0.8) 0%, rgba(13, 16, 25, 0.9) 100%)',
                    'linear-gradient(135deg, rgba(11, 14, 22, 0.8) 0%, rgba(13, 16, 25, 0.9) 100%)',
                  ],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
              >
                <div className="text-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 360, 0],
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    <MapPin className="w-16 h-16 mx-auto mb-4" style={{ color: '#B50C00' }} />
                  </motion.div>
                  <motion.div
                    className="text-xl mb-2"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: '#FFFFFF'
                    }}
                    animate={{
                      textShadow: [
                        '0 0 10px rgba(181, 12, 0, 0.3)',
                        '0 0 20px rgba(181, 12, 0, 0.6)',
                        '0 0 10px rgba(181, 12, 0, 0.3)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    MAJESTIC DE WOLOGUÈDÈ
                  </motion.div>
                  <div
                    className="text-sm"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: '#526371'
                    }}
                  >
                    Cotonou, Bénin
                  </div>
                </div>
              </motion.div>

              {/* Badge animé */}
              <motion.div
                className="absolute top-6 left-6 px-4 py-2 rounded-full"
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
                {' LIEU DE L\'ÉVÉNEMENT'}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* FAQ SECTION avec animations d'accordéon améliorées */}
      <motion.section
        ref={faqRef}
        className="relative py-20 md:py-32 overflow-hidden"
        style={{ background: '#0B0E16' }}
        onHoverStart={() => setHoveredSection('faq')}
        onHoverEnd={() => setHoveredSection(null)}
      >
        <FloatingParticles />

        <div className="max-w-[800px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl md:text-6xl mb-4"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#FFFFFF'
              }}
            >
              <AnimatedText text="Questions" delay={0.2} /><br />
              <AnimatedText text="fréquentes" delay={0.5} />
            </h2>
            <motion.p
              className="text-lg"
              style={{
                fontFamily: 'var(--font-body)',
                color: '#526371'
              }}
              animate={{
                scale: hoveredSection === 'faq' ? [1, 1.02, 1] : 1,
              }}
            >
              On a les réponses.
            </motion.p>
          </motion.div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(137, 140, 150, 0.2)'
                }}
              >
                <motion.button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition-all relative group"
                  style={{
                    background: openFaqIndex === index ? 'rgba(255, 255, 255, 0.02)' : 'transparent'
                  }}
                  whileHover={{ x: 5 }}
                >
                  <span
                    className="text-base pr-4"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 500,
                      color: '#FFFFFF'
                    }}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ 
                      rotate: openFaqIndex === index ? 180 : 0,
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ color: '#B50C00' }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>

                  {/* Ripple effect on hover */}
                  <motion.span
                    className="absolute inset-0 bg-[#B50C00] opacity-0 group-hover:opacity-10"
                    style={{ borderRadius: 'inherit' }}
                    animate={{
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                </motion.button>

                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        className="px-6 pb-5 text-sm leading-relaxed"
                        style={{
                          fontFamily: 'var(--font-body)',
                          color: '#738694',
                          borderTop: '1px solid rgba(137, 140, 150, 0.1)'
                        }}
                        initial={{ y: -10 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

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
    </div>
  );
}

export default App;