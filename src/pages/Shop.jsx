import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAzimo } from '../context/AzimoContext';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Loader2 } from 'lucide-react';
import FilterSidebar from '../components/shop/FilterSidebar';
import styles from '../styles/Shop.module.css';
import ProductModal from '../components/shop/ProductModal';

const Shop = () => {
  const { products, loading } = useAzimo();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedSubs, setSelectedSubs] = useState([]);
  const [sortOrder, setSortOrder] = useState('low-high');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const menuStructure = useMemo(() => {
    const structure = {};
    products.forEach((p) => {
      const isLive = p.is_active === 'TRUE' || p.is_active === true;
      if (p.category && isLive) {
        if (!structure[p.category]) structure[p.category] = new Set();
        structure[p.category].add(p.sub_category);
      }
    });
    return structure;
  }, [products]);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && !loading && Object.keys(menuStructure).length > 0) {
      const actualCat = Object.keys(menuStructure).find(
        (c) => c.toLowerCase() === categoryParam.toLowerCase(),
      );
      if (actualCat) {
        setSelectedCats([actualCat]);
        setSelectedSubs(Array.from(menuStructure[actualCat] || []));
      }
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, loading, menuStructure, setSearchParams]);

  const handleCatToggle = (cat) => {
    const subs = Array.from(menuStructure[cat] || []);
    if (selectedCats.includes(cat)) {
      setSelectedCats(selectedCats.filter((c) => c !== cat));
      setSelectedSubs(selectedSubs.filter((s) => !subs.includes(s)));
    } else {
      setSelectedCats([...selectedCats, cat]);
      setSelectedSubs([...new Set([...selectedSubs, ...subs])]);
    }
  };

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      const isLive = p.is_active === 'TRUE' || p.is_active === true;
      const searchStr =
        `${p.name} ${p.category} ${p.sub_category}`.toLowerCase();
      return (
        isLive &&
        searchStr.includes(searchTerm.toLowerCase()) &&
        (selectedCats.length === 0 || selectedCats.includes(p.category)) &&
        (selectedSubs.length === 0 || selectedSubs.includes(p.sub_category))
      );
    });
    return filtered.sort((a, b) =>
      sortOrder === 'low-high' ? a.price - b.price : b.price - a.price,
    );
  }, [products, searchTerm, selectedCats, selectedSubs, sortOrder]);

  if (loading)
    return (
      <div className={styles.loadingOverlay}>
        <Loader2 className={styles.spinner} size={48} />
      </div>
    );

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.searchHeader}>
        <div className={styles.searchBar}>
          <input
            type='text'
            placeholder='Search...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className={styles.searchIcon}>
            <Search size={18} />
          </div>
        </div>
      </header>

      <div className={styles.mainLayout}>
        <FilterSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          menuStructure={menuStructure}
          selectedCats={selectedCats}
          handleCatToggle={handleCatToggle}
          selectedSubs={selectedSubs}
          handleSubToggle={(sub) =>
            setSelectedSubs((prev) =>
              prev.includes(sub)
                ? prev.filter((s) => s !== sub)
                : [...prev, sub],
            )
          }
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          resetFilters={() => {
            setSelectedCats([]);
            setSelectedSubs([]);
            setSearchTerm('');
          }}
        />

        <main className={styles.contentArea}>
          <div className={styles.controlBar}>
            <button
              className={styles.mobileFilterBtn}
              onClick={() => setIsSidebarOpen(true)}
            >
              <Filter size={18} /> <span>Filter</span>
            </button>
            <div className={styles.resultsCount}>
              <strong>{filteredProducts.length}</strong> items available
            </div>
          </div>

          {/* NEW: Check if products exist */}
          {filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              {filteredProducts.map((p) => (
                <ProductCard
                  key={p.product_id}
                  product={p}
                  onView={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <Search size={48} />
              </div>
              <h2>No matches found</h2>
              <p>Try adjusting your filters or searching for something else.</p>
              <button
                className={styles.clearAllBtn}
                onClick={() => {
                  setSelectedCats([]);
                  setSelectedSubs([]);
                  setSearchTerm('');
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Shop;
