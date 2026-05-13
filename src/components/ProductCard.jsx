import React, { useState } from 'react';
import { ShoppingCart, Loader2, Sparkles, Eye } from 'lucide-react';
import { useAzimo } from '../context/AzimoContext';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product, onView }) => {
  const { addToCart, config } = useAzimo();
  const [imgLoading, setImgLoading] = useState(true);

  const multiplier = parseFloat(config?.points_per_dollar) || 1;
  const earnedPoints = Math.round(parseFloat(product.price) * multiplier);

  return (
    <div className={styles.card}>
      {/* Clickable Image Wrapper to trigger Modal */}
      <div className={styles.imgWrapper} onClick={() => onView(product)}>
        {config?.loyalty_feature === 'ENABLED' && earnedPoints > 0 && (
          <div className={styles.pointsBadge}>
            <Sparkles size={12} />
            <span>Earn +{earnedPoints} Pts</span>
          </div>
        )}

        {imgLoading && (
          <div className={styles.imgPlaceholder}>
            <Loader2 className={styles.miniSpin} />
          </div>
        )}

        <img
          src={product.image_url}
          alt={product.name}
          onLoad={() => setImgLoading(false)}
          className={`${imgLoading ? styles.hidden : styles.visible} ${styles.productImg}`}
        />

        {/* Updated Hover Overlay with View Details Hint */}
        {!imgLoading && (
          <div className={styles.overlay}>
            <div className={styles.viewHint}>
              <Eye size={20} />
              <span>View Details</span>
            </div>
          </div>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.categoryRow}>
          <span className={styles.petCategory}>{product.category}</span>
          {/* <div className={styles.rating}>
            <Star size={10} fill='#ffb800' color='#ffb800' />
            <span>4.9</span>
          </div> */}
        </div>

        <h4
          className={styles.title}
          onClick={() => onView(product)}
          style={{ cursor: 'pointer' }}
        >
          {product.name}
        </h4>

        <p className={styles.subCat}>{product.sub_category}</p>

        <div className={styles.bottom}>
          <span className={styles.price}>
            ${parseFloat(product.price).toFixed(2)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevent modal opening when clicking button
              addToCart(product);
            }}
            className={styles.mobileAddBtn}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
