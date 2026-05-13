import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAzimo } from '../context/AzimoContext';
import styles from '../styles/GallerySection.module.css';

const GallerySection = () => {
  const { gallery, loading } = useAzimo();
  const navigate = useNavigate();

  const handleGalleryClick = (category) => {
    if (category) {
      navigate(`/shop?category=${encodeURIComponent(category)}`);
    } else {
      navigate('/shop');
    }
  };

  // 1. Skeleton UI Component
  const GallerySkeleton = () => (
    <div className={styles.grid}>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`${styles.skeletonCard} ${i % 3 === 0 ? styles.tall : ''}`}
        />
      ))}
    </div>
  );

  return (
    <section className={styles.container}>
      {loading ? (
        <GallerySkeleton />
      ) : (
        <div className={styles.grid}>
          {gallery.map((item, index) => (
            <div
              key={index}
              className={`${styles.card} ${index % 3 === 0 ? styles.tall : ''}`}
              onClick={() => handleGalleryClick(item.filter_category)}
            >
              <img
                src={item.image_url}
                alt={item.alt_text}
                style={{ pointerEvents: 'none' }}
              />
              <div className={styles.overlay} style={{ pointerEvents: 'none' }}>
                <span>Shop {item.alt_text}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default GallerySection;
