import React, { useState } from 'react';
import { useAzimo } from '../context/AzimoContext';
import { authenticateUser } from '../services/authService';
import {
  Eye,
  EyeOff,
  LogOut,
  User as UserIcon,
  Phone,
  ShieldCheck,
  Award,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import styles from '../styles/Account.module.css';

const Account = () => {
  const {
    user,
    setUser,
    logout,
    config,
    getUserTier,
    loading: contextLoading,
    // refreshUser,
  } = useAzimo();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');
  // const [isSyncing, setIsSyncing] = useState(true);
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    name: '',
  });

  const userTier = user ? getUserTier(user.points) : null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setError('');
    try {
      const data = await authenticateUser(
        formData.phone,
        formData.password,
        formData.name,
        isLogin,
      );
      if (data.success) {
        const normalizedUser = {
          ...data.user,
          phone: data.user.phone_number || data.user.phone,
        };
        setUser(normalizedUser);
        localStorage.setItem('azimo_user', JSON.stringify(normalizedUser));
      } else {
        setError(data.message || 'Authentication failed.');
      }
    } catch (err) {
      setError('Azimo database is currently unreachable.');
    } finally {
      setAuthLoading(false);
    }
  };

  // --- 1. PROFILE VIEW ---
  if (user) {
    return (
      <div className={styles.profileContainer}>
        <div className={styles.profileCard}>
          {/* Show Skeleton if background loading is active */}
          {contextLoading ? (
            <div className={styles.skeletonWrapper}>
              <div className={styles.avatarSkeleton} />
              <div className={styles.lineSkeletonShort} />
              <div className={styles.lineSkeletonLong} />
              <div className={styles.lineSkeletonShort} />
            </div>
          ) : (
            <>
              <div
                className={styles.avatar}
                style={{ backgroundColor: userTier?.hex_color || '#f06a24' }}
              >
                {user.full_name?.charAt(0) || 'U'}
              </div>

              <h2 className={styles.userName}>{user.full_name}</h2>

              {userTier && (
                <span
                  className={styles.tierTag}
                  style={{
                    backgroundColor: userTier.hex_color + '20',
                    color: userTier.hex_color,
                  }}
                >
                  <Award size={14} /> {userTier.name}
                </span>
              )}

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <Phone size={18} />
                  <span>{user.phone || user.phone_number}</span>
                </div>

                {config?.loyalty_feature === 'ENABLED' && (
                  <div
                    className={styles.infoItem}
                    style={{ color: userTier?.hex_color }}
                  >
                    <ShieldCheck size={18} />
                    <span>{user.points || 0} Points (Live)</span>
                  </div>
                )}
              </div>

              {/* FIX: Logout button only renders when data is ready[cite: 3] */}
              <Button variant='secondary' fullWidth onClick={logout}>
                <LogOut size={18} /> Logout
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  // --- 2. AUTHENTICATION VIEW ---
  return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <h1 className={styles.authLogo}>
          AZIMO<span>.</span>
        </h1>

        {!isLogin && config?.loyalty_feature === 'ENABLED' && (
          <div className={styles.signupBonus}>
            <Sparkles size={16} />
            <span>
              First Registration? Join & Get {config.loyalty_signup_bonus || 0}{' '}
              points!
            </span>
          </div>
        )}

        {error && <div className={styles.errorBanner}>{error}</div>}

        <form onSubmit={handleAuth} className={styles.authForm}>
          {!isLogin && (
            <div className={styles.inputGroup}>
              <UserIcon size={18} />
              <input
                type='text'
                placeholder='Full Name'
                required
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          )}
          <div className={styles.inputGroup}>
            <Phone size={18} />
            <input
              type='tel'
              placeholder='Phone Number'
              required
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
          <div className={styles.inputGroup}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Password'
              required
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className={styles.eyeIcon}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>
          <Button
            variant='primary'
            fullWidth
            type='submit'
            disabled={authLoading}
          >
            {authLoading
              ? 'Verifying...'
              : isLogin
                ? 'Sign In'
                : 'Create Account'}
          </Button>
        </form>

        <div className={styles.switchArea}>
          <button
            className={styles.switchBtn}
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
          >
            {isLogin
              ? 'New to Azimo? Create Account'
              : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
