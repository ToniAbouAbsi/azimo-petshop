import React from 'react';
import { useAzimo } from '../context/AzimoContext';
import styles from '../styles/LoyaltyStatus.module.css';

const LoyaltyStatus = () => {
  const { user, config } = useAzimo();

  // If loyalty is disabled in Google Sheets, return nothing
  if (!config?.loyaltyActive || !user) return null;

  return (
    <div className={styles.loyaltyCard}>
      <div className={styles.header}>
        <span className={styles.tierName}>{user.current_tier}</span>
        <span className={styles.points}>{user.points} Points</span>
      </div>
      <div className={styles.progressBar}>
        {/* Simple logic: fill bar based on points / 500 (Hero threshold) */}
        <div
          className={styles.fill}
          style={{ width: `${Math.min((user.points / 500) * 100, 100)}%` }}
        />
      </div>
      <p className={styles.hint}>Keep shopping to become an Ulti-Mutt Hero!</p>
    </div>
  );
};

export default LoyaltyStatus;
