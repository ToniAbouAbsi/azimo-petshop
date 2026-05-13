import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Phone, Award, Sparkles } from 'lucide-react';
import { useAzimo } from '../context/AzimoContext';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const { cart, setIsCartOpen, user, config, getUserTier, loading } =
    useAzimo();
  const navigate = useNavigate();
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const userTier = user ? getUserTier(user.points) : null;

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={styles.stickyHeader}>
      <div className={styles.announcer}>
        <a href='tel:+96170885228'>
          <Phone size={14} /> +961 70 885 228
        </a>
        <a
          href='https://www.instagram.com/azimo.lb/'
          target='_blank'
          rel='noreferrer'
          className={styles.socialLink}
        >
          <svg
            width='14'
            height='14'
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
      </div>

      <div className={styles.mainNav}>
        <Link to='/' className={styles.logo} onClick={handleLogoClick}>
          AZIMO<span>.</span>
        </Link>

        <div className={styles.actions}>
          {/* Isolated Loading Skeleton */}
          {loading ? (
            <div className={styles.skeletonPill} />
          ) : (
            <>
              {/* LOGGED IN: Show if points > 0 and enabled */}
              {user &&
                user.points > 0 &&
                config?.loyalty_feature === 'ENABLED' && (
                  <div
                    className={styles.loyaltyPill}
                    style={{
                      backgroundColor: userTier?.hex_color + '15',
                      color: userTier?.hex_color,
                    }}
                  >
                    <Award size={16} />
                    <span>{user.points} pts</span>
                  </div>
                )}

              {/* GUEST: Incentive logic based on loyalty_signup_bonus */}
              {!user && config?.loyalty_feature === 'ENABLED' && (
                <Link to='/account' className={styles.guestIncentive}>
                  <Sparkles size={14} />
                  <span>
                    {Number(config.loyalty_signup_bonus) > 0
                      ? `Join & Get ${config.loyalty_signup_bonus} pts`
                      : 'Join Us'}
                  </span>
                </Link>
              )}
            </>
          )}

          <div className={styles.iconContainer}>
            <div
              className={styles.iconItem}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </div>
            <Link to='/account' className={styles.iconItem}>
              <User
                strokeWidth={1.5}
                style={user && userTier ? { color: userTier.hex_color } : {}}
              />
              {user && (
                <div
                  className={styles.activeDot}
                  style={{ backgroundColor: userTier?.hex_color }}
                />
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
