import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Trash2,
  Award,
  Sparkles,
  Minus,
  Plus,
  Loader2,
  LogIn,
} from 'lucide-react';
import { useAzimo } from '../context/AzimoContext';
import styles from '../styles/SidebarCart.module.css';
import Button from '../components/Button';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { useNavigate } from 'react-router-dom'; // Assuming you use react-router

const SidebarCart = () => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();
  const API_URL =
    'https://script.google.com/macros/s/AKfycbwZkH2I6sNuvXIFaQZvur2E0Ev_HYQXLOJpW6AwXCy7Vpq2PRRlcyBy9u6j4W11MH2p/exec';

  const {
    cart,
    setCart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    getCartTotals,
    config,
    user,
  } = useAzimo();

  const groupedCart = useMemo(() => {
    const groups = {};
    cart.forEach((item) => {
      const id = item.product_id;
      if (!groups[id]) {
        groups[id] = { ...item, quantity: 1 };
      } else {
        groups[id].quantity += 1;
      }
    });
    return Object.values(groups);
  }, [cart]);

  const rawTotals = getCartTotals() || {
    subtotal: 0,
    discountAmount: 0,
    total: 0,
    discountPercent: 0,
  };
  const isLoyaltyEnabled = config?.loyalty_feature === 'ENABLED';
  const pointsMultiplier = parseFloat(config?.points_per_dollar) || 1;

  const subtotal = parseFloat(rawTotals.subtotal) || 0;
  const discountAmount = isLoyaltyEnabled
    ? parseFloat(rawTotals.discountAmount) || 0
    : 0;
  const discountPercent = isLoyaltyEnabled
    ? parseFloat(rawTotals.discountPercent) || 0
    : 0;
  const finalTotal = subtotal - discountAmount;

  const pointsToEarn = Math.floor(finalTotal * pointsMultiplier);

  const updateQuantity = (productId, delta) => {
    if (delta > 0) {
      const itemToAdd = cart.find((i) => i.product_id === productId);
      if (itemToAdd) setCart([...cart, itemToAdd]);
    } else {
      const index = cart.findIndex((i) => i.product_id === productId);
      if (index > -1) {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
      }
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isCheckingOut) return;
    setIsCheckingOut(true);

    const orderData = {
      items: groupedCart,
      subtotal,
      total: finalTotal,
      discountAmount,
      discountPercent,
      isLoyaltyEnabled,
      earnedPoints: pointsToEarn,
      userTier: user?.tier || 'Standard',
    };

    const orderParams = new URLSearchParams({
      action: 'create_order',
      phone: user?.phone || user?.phone_number || 'GUEST',
      customer_name: user?.full_name || 'Guest',
      total: finalTotal.toFixed(2),
      discount: discountAmount.toFixed(2),
      points_earned: isLoyaltyEnabled ? pointsToEarn.toString() : '0',
      items: JSON.stringify(
        groupedCart.map((i) => ({
          name: i.name,
          qty: i.quantity,
          price: i.price,
        })),
      ),
    });

    try {
      const response = await fetch(`${API_URL}?${orderParams.toString()}`);
      const data = await response.json();
      if (data.success) {
        const waLink = generateWhatsAppLink(config.whatsapp_phone, orderData);
        window.open(waLink, '_blank', 'noopener,noreferrer');
        setCart([]);
        setIsCartOpen(false);
      }
    } catch (error) {
      console.error('Checkout Error:', error);
      window.open(
        generateWhatsAppLink(config.whatsapp_phone, orderData),
        '_blank',
      );
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            className={styles.sidebar}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
          >
            <div className={styles.header}>
              <div className={styles.headerTitle}>
                <ShoppingBag size={22} color='#f06a24' />
                <h3>Your Bag</h3>
                <span className={styles.badge}>{cart.length}</span>
              </div>
              <X
                className={styles.closeIcon}
                onClick={() => setIsCartOpen(false)}
              />
            </div>

            <div className={styles.itemList}>
              {groupedCart.length === 0 ? (
                <div className={styles.empty}>
                  <ShoppingBag size={48} color='#eee' />
                  <p>Your bag is empty</p>
                </div>
              ) : (
                groupedCart.map((item) => (
                  <div key={item.product_id} className={styles.cartItem}>
                    <div className={styles.imgArea}>
                      <img src={item.image_url} alt={item.name} />
                    </div>
                    <div className={styles.itemMeta}>
                      <div className={styles.itemTop}>
                        <h4>{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.product_id)}
                          className={styles.trash}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className={styles.itemPrice}>
                        ${parseFloat(item.price || 0).toFixed(2)}
                      </p>
                      <div className={styles.qtyWidget}>
                        <button
                          onClick={() => updateQuantity(item.product_id, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product_id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.bill}>
                  <div className={styles.row}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {isLoyaltyEnabled && discountPercent > 0 && (
                    <div className={styles.discountRow}>
                      <span className={styles.flexCenter}>
                        <Award size={14} /> {discountPercent}% {user?.tier}{' '}
                        Discount
                      </span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className={styles.totalRow}>
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* UPDATED: Points Logic for Guests vs Logged In */}
                {isLoyaltyEnabled &&
                  (user ? (
                    <div className={styles.pointsBox}>
                      <Sparkles size={14} />
                      <span>
                        Earn <strong>{pointsToEarn}</strong> Azimo Points
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`${styles.pointsBox} ${styles.guestPoints}`}
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/account');
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <LogIn size={14} />
                      <span>
                        <strong>Login</strong> to earn {pointsToEarn} points!
                      </span>
                    </div>
                  ))}

                <Button
                  variant='primary'
                  fullWidth
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    <>
                      <Loader2 className={styles.spinner} size={18} />
                      <span>Processing...</span>
                    </>
                  ) : (
                    'Checkout via WhatsApp'
                  )}
                </Button>
                <button
                  className={styles.continue}
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SidebarCart;
