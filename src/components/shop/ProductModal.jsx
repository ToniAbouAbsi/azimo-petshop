import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ShieldCheck, Truck, ShoppingCart } from 'lucide-react';
import { useAzimo } from '../../context/AzimoContext';
import styles from '../../styles/ProductModal.module.css';

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart, config } = useAzimo();

  if (!product) return null;

  const isLoyaltyEnabled = config?.loyalty_feature === 'ENABLED';
  const multiplier = parseFloat(config?.points_per_dollar) || 1;
  const earnedPoints = Math.floor(parseFloat(product.price || 0) * multiplier);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={styles.modalWrapper}
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className={styles.container}>
              <header className={styles.header}>
                <div className={styles.headerInfo}>
                  <span className={styles.miniTag}>{product.category}</span>
                  <h4>Product Details</h4>
                </div>
                <button className={styles.closeCircle} onClick={onClose}>
                  <X size={18} />
                </button>
              </header>

              <div className={styles.scrollArea}>
                <div className={styles.imagePreview}>
                  <img src={product.image_url} alt={product.name} />
                </div>

                <div className={styles.details}>
                  <div className={styles.titleSection}>
                    <h2 className={styles.title}>{product.name}</h2>
                    <div className={styles.priceTag}>
                      ${parseFloat(product.price).toFixed(2)}
                    </div>
                  </div>

                  <div className={styles.metaRow}>
                    {/* <div className={styles.rating}>
                      <Star size={12} fill='#ffb800' color='#ffb800' />
                      <span>4.9</span>
                    </div> */}
                    {isLoyaltyEnabled && (
                      <div className={styles.pointsPill}>
                        <Sparkles size={11} />
                        <span>+{earnedPoints} Points</span>
                      </div>
                    )}
                  </div>

                  <p className={styles.description}>
                    {product.description ||
                      'Indulge your pet with our boutique grade selection, designed for premium comfort.'}
                  </p>

                  <div className={styles.infoGrid}>
                    <div className={styles.infoItem}>
                      <Truck size={14} />
                      <span>Fast Delivery</span>
                    </div>
                    <div className={styles.infoItem}>
                      <ShieldCheck size={14} />
                      <span>Quality Assured</span>
                    </div>
                  </div>
                </div>
              </div>

              <footer className={styles.footer}>
                <button
                  className={styles.addBtn}
                  onClick={() => {
                    addToCart(product);
                    onClose();
                  }}
                >
                  <ShoppingCart size={18} />
                  <span>
                    Add to Bag — ${parseFloat(product.price).toFixed(2)}
                  </span>
                </button>
              </footer>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
