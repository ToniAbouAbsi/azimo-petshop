import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  fullWidth = false,
}) => {
  const isPrimary = variant === 'primary';

  return (
    <motion.button
      whileHover={{ y: -3, boxShadow: '0 15px 30px rgba(230, 126, 58, 0.2)' }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        width: fullWidth ? '100%' : 'auto',
        padding: '16px 32px',
        borderRadius: '18px',
        fontSize: '1rem',
        fontWeight: '700',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        background: isPrimary ? 'var(--azimo-orange)' : 'var(--azimo-white)',
        color: isPrimary ? 'var(--azimo-white)' : 'var(--azimo-dark)',
        transition: 'all 0.3s ease',
      }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
