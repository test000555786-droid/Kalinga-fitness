// src/components/ui/Button.jsx
import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const Button = forwardRef(({
  children,
  variant  = 'primary',
  size     = 'md',
  icon,
  iconRight,
  onClick,
  href,
  target,
  className = '',
  disabled  = false,
  type      = 'button',
  ...props
}, ref) => {

  const base = `
    inline-flex items-center justify-center gap-2
    font-heading font-bold uppercase tracking-widest
    cursor-pointer select-none no-underline
    transition-all duration-300 relative overflow-hidden
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const sizes = {
    sm:  'text-sm px-5 py-2.5 rounded',
    md:  'text-base px-7 py-3.5 rounded',
    lg:  'text-lg px-10 py-4 rounded-sm',
    xl:  'text-xl px-12 py-5 rounded-sm',
  };

  const variants = {
    primary: `
      bg-gradient-to-r from-yellow-400 to-yellow-500
      text-black
      shadow-[0_0_20px_rgba(255,215,0,0.3)]
      hover:shadow-[0_0_40px_rgba(255,215,0,0.6)]
      hover:-translate-y-0.5
      active:translate-y-0
    `,
    outline: `
      bg-transparent text-white
      border border-white/30
      hover:border-yellow-400 hover:text-yellow-400
      hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]
      hover:-translate-y-0.5
    `,
    ghost: `
      bg-transparent text-yellow-400
      hover:bg-yellow-400/10
      hover:-translate-y-0.5
    `,
    dark: `
      bg-white/5 text-white
      border border-white/10
      hover:bg-white/10 hover:border-white/20
      hover:-translate-y-0.5
    `,
  };

  const classes = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      {/* Shimmer effect on hover */}
      <span
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent
          group-hover:translate-x-full transition-transform duration-700 ease-in-out"
        aria-hidden
      />
      {icon && <span className="relative z-10 flex-shrink-0">{icon}</span>}
      <span className="relative z-10">{children}</span>
      {iconRight && <span className="relative z-10 flex-shrink-0">{iconRight}</span>}
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={`group ${classes}`}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${classes}`}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
