import React from 'react';
import { Phone, MapPin, Heart } from 'lucide-react';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brandSection}>
          <h2 className={styles.logo}>
            AZIMO<span>.</span>
          </h2>
          <p>
            Providing the purrfect choices for your furry friends in Lebanon
            since 2026.
          </p>
        </div>

        <div className={styles.linksSection}>
          <h4>Contact Us</h4>
          <a href='tel:+96170885228'>
            <Phone size={18} /> +961 70 885 228
          </a>
          <a
            href='https://www.instagram.com/azimo.lb/'
            target='_blank'
            rel='noreferrer'
            className={styles.socialLink}
          >
            {/* Custom Sleek Instagram SVG */}
            <svg
              width='18'
              height='18'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <rect x='2' y='2' width='20' height='20' rx='5' ry='5'></rect>
              <path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z'></path>
              <line x1='17.5' y1='6.5' x2='17.51' y2='6.5'></line>
            </svg>
            AZIMO.LB
          </a>
          <span>
            <MapPin size={18} /> Lebanon
          </span>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>
          © 2026 Azimo Pet Shop. Made with{' '}
          <Heart
            size={14}
            fill='var(--azimo-orange)'
            color='var(--azimo-orange)'
          />{' '}
          for pets.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
