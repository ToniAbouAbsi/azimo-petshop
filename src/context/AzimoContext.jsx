import React, { createContext, useContext, useState, useEffect } from 'react';

const AzimoContext = createContext();
const API_URL =
  'https://script.google.com/macros/s/AKfycbwZkH2I6sNuvXIFaQZvur2E0Ev_HYQXLOJpW6AwXCy7Vpq2PRRlcyBy9u6j4W11MH2p/exec';

export const AzimoProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [tiers, setTiers] = useState([]);
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [gallery, setGallery] = useState([]);
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem('azimo_user')) || null,
  );
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem('azimo_cart')) || [],
  );

  const refreshUser = async () => {
    const identifier = user?.phone_number || user?.phone;

    if (!identifier) {
      console.error('No phone identifier found for refresh');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}?action=get_user&phone=${identifier}`);
      const data = await res.json();

      if (data.success) {
        const updatedUser = {
          ...data.user,
          phone: data.user.phone_number,
        };

        setUser(updatedUser);
        localStorage.setItem('azimo_user', JSON.stringify(updatedUser));
      }
    } catch (err) {
      console.error('Sync failed', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initData = async () => {
      try {
        const res = await fetch(`${API_URL}?action=fetch_init`);
        const data = await res.json();
        if (data.success) {
          setProducts(data.products);
          setTiers(data.tiers || []);
          setGallery(data.gallery);

          console.log(data);

          const configMap = (data.config || []).reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
          }, {});
          setConfig(configMap);
        }
      } catch (err) {
        console.error('Init failed:', err);
      } finally {
        setLoading(false);
      }
    };
    initData();
  }, []);

  useEffect(() => {
    const syncData = async () => {
      // Only attempt refresh if a user object exists
      if (user) {
        try {
          await refreshUser();
        } catch (err) {
          console.error('Live sync failed:', err);
        }
      }
    };
    syncData();
  }, []);

  useEffect(() => {
    localStorage.setItem('azimo_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('azimo_cart', JSON.stringify(cart));
  }, [cart]);

  // Helper: Find user's current tier based on points
  const getUserTier = (points) => {
    if (!tiers || tiers.length === 0) return null;
    return (
      [...tiers]
        .sort((a, b) => b.min_points - a.min_points)
        .find((t) => points >= t.min_points) || tiers[0]
    );
  };

  // --- DYNAMIC BASKET CALCULATION PER TIER ---
  const getCartTotals = () => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const userTier = user ? getUserTier(user.points) : null;

    // Reads 'discount_percent' column dynamically from your Tiers sheet
    const discountPercent = userTier
      ? parseFloat(userTier.discount_percent || 0)
      : 0;
    const discountAmount = subtotal * (discountPercent / 100);
    const total = subtotal - discountAmount;

    return {
      subtotal,
      discountAmount,
      total,
      discountPercent,
    };
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find(
        (item) => item.product_id === product.product_id,
      );
      if (exists) {
        return prev.map((item) =>
          item.product_id === product.product_id
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          ...product,
          qty: 1,
          category: product.category,
          sub_category: product.sub_category,
        },
      ];
    });
    setIsCartOpen(true);
  };

  // --- FIX: Added missing removeFromCart function ---
  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product_id !== productId));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('azimo_user');
  };

  return (
    <AzimoContext.Provider
      value={{
        products,
        tiers,
        config,
        getUserTier,
        user,
        gallery,
        setUser,
        logout,
        loading,
        cart,
        setCart,
        addToCart,
        removeFromCart, // Added to stop the crash
        getCartTotals, // Added for dynamic calculations
        isCartOpen,
        setIsCartOpen,
        refreshUser,
      }}
    >
      {children}
    </AzimoContext.Provider>
  );
};

export const useAzimo = () => useContext(AzimoContext);
