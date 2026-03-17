import { useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

export interface Ticket {
  id: string;
  category: string;
  badge: string;
  badgeColor: 'standard' | 'popular' | 'vip' | 'exclusive';
  name: string;
  price: number;
  priceDisplay: string;
  advantages: string[];
  availablePercent: number;
  remaining: number;
  maxPerOrder: number;
  isPopular?: boolean;
}

interface TicketCardProps {
  ticket: Ticket;
  quantity: number;
  onQuantityChange: (id: string, quantity: number) => void;
}

const badgeStyles = {
  standard: {
    background: 'rgba(83, 99, 113, 0.2)',
    color: '#526371',
    border: 'none'
  },
  popular: {
    background: 'rgba(181, 12, 0, 0.2)',
    color: '#B50C00',
    border: '1px solid rgba(181, 12, 0, 0.3)'
  },
  vip: {
    background: 'rgba(181, 12, 0, 0.15)',
    color: '#B50C00',
    border: '1px solid rgba(181, 12, 0, 0.3)'
  },
  exclusive: {
    background: 'rgba(255, 180, 0, 0.15)',
    color: '#FFB400',
    border: '1px solid rgba(255, 180, 0, 0.3)'
  }
};

const progressColors = {
  high: '#B50C00',
  medium: '#FF8C00',
  low: '#738694',
  critical: '#FF4444'
};

export function TicketCard({ ticket, quantity, onQuantityChange }: TicketCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const badgeStyle = badgeStyles[ticket.badgeColor];
  const progressColor = ticket.availablePercent < 15 
    ? progressColors.critical 
    : ticket.availablePercent < 30 
      ? progressColors.low 
      : ticket.availablePercent < 60 
        ? progressColors.medium 
        : progressColors.high;

  const handleIncrement = () => {
    if (quantity < ticket.maxPerOrder) {
      onQuantityChange(ticket.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(ticket.id, quantity - 1);
    }
  };

  const cardStyle = ticket.isPopular
    ? {
        border: '1.5px solid rgba(181, 12, 0, 0.5)',
        boxShadow: isHovered 
          ? '0 0 60px rgba(181, 12, 0, 0.4), 0 8px 32px rgba(181, 12, 0, 0.2)'
          : '0 0 40px rgba(181, 12, 0, 0.25), 0 0 80px rgba(181, 12, 0, 0.08)'
      }
    : {
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: 'none'
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative p-6 rounded-2xl transition-all duration-300"
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        backdropFilter: 'blur(24px)',
        ...cardStyle
      }}
    >
      {ticket.isPopular && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(181, 12, 0, 0.1), transparent 70%)'
          }}
        />
      )}

      {/* Badge */}
      <div className="mb-4">
        <span
          className="inline-block px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider"
          style={{
            fontFamily: 'var(--font-mono)',
            ...badgeStyle
          }}
        >
          {ticket.badge}
        </span>
      </div>

      {/* Name & Price */}
      <h3
        className="text-3xl mb-2"
        style={{
          fontFamily: 'var(--font-display)',
          color: '#FFFFFF'
        }}
      >
        {ticket.name}
      </h3>
      <div
        className="text-4xl mb-6"
        style={{
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: '#FFFFFF',
          ...(ticket.badgeColor === 'exclusive' && {
            background: 'linear-gradient(90deg, #FFB400 0%, #FF8C00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          })
        }}
      >
        {ticket.priceDisplay}
      </div>

      {/* Advantages */}
      <div className="mb-6">
        <div
          className="text-xs uppercase tracking-wider mb-3 opacity-50"
          style={{
            fontFamily: 'var(--font-mono)',
            color: '#738694'
          }}
        >
          ——— Ce qui est inclus ———
        </div>
        <ul className="space-y-2">
          {ticket.advantages.map((advantage, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm"
              style={{
                color: '#738694',
                fontFamily: 'var(--font-body)'
              }}
            >
              <span style={{ color: '#B50C00' }}>•</span>
              <span>{advantage}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[11px] uppercase tracking-wider"
            style={{
              fontFamily: 'var(--font-mono)',
              color: progressColor
            }}
          >
            {ticket.remaining} places restantes
          </span>
          {ticket.availablePercent < 15 && (
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-[10px] uppercase px-2 py-0.5 rounded"
              style={{
                fontFamily: 'var(--font-mono)',
                background: 'rgba(255, 68, 68, 0.2)',
                color: '#FF4444'
              }}
            >
              LAST TICKETS
            </motion.span>
          )}
        </div>
        <div
          className="w-full h-1 rounded-full overflow-hidden"
          style={{ background: 'rgba(255, 255, 255, 0.06)' }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${ticket.availablePercent}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            className="h-full rounded-full"
            style={{
              background: progressColor,
              boxShadow: `0 0 10px ${progressColor}`
            }}
          />
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={handleDecrement}
          disabled={quantity === 0}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#FFFFFF'
          }}
        >
          <Minus className="w-4 h-4" />
        </button>
        
        <motion.div
          key={quantity}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="min-w-[32px] text-center text-xl"
          style={{
            fontFamily: 'var(--font-mono)',
            color: '#FFFFFF'
          }}
        >
          {quantity}
        </motion.div>
        
        <button
          onClick={handleIncrement}
          disabled={quantity >= ticket.maxPerOrder}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#B50C00] hover:border-[#B50C00]"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#FFFFFF'
          }}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => onQuantityChange(ticket.id, quantity > 0 ? quantity : 1)}
        className="w-full py-3.5 rounded-lg uppercase tracking-wider text-sm transition-all duration-300"
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
          ...(ticket.isPopular || quantity > 0
            ? {
                background: '#B50C00',
                color: '#FFFFFF',
                boxShadow: isHovered
                  ? '0 0 60px rgba(181, 12, 0, 0.5), 0 8px 32px rgba(181, 12, 0, 0.3)'
                  : '0 0 40px rgba(181, 12, 0, 0.35), 0 0 80px rgba(181, 12, 0, 0.12)'
              }
            : {
                border: '1px solid #526371',
                color: '#526371',
                background: 'transparent'
              })
        }}
      >
        {quantity > 0 ? `${quantity} ajouté${quantity > 1 ? 's' : ''}` : 'Ajouter'}
      </button>
    </motion.div>
  );
}
