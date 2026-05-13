import React from 'react';
import { X, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '../../styles/Shop.module.css';

const FilterSidebar = ({
  isOpen,
  onClose,
  menuStructure,
  selectedCats,
  handleCatToggle,
  selectedSubs,
  handleSubToggle,
  sortOrder,
  setSortOrder,
  resetFilters,
}) => {
  return (
    <aside
      className={`${styles.sidebar} ${isOpen ? styles.sidebarActive : ''}`}
    >
      <div className={styles.sidebarHeader}>
        <h3>Filters</h3>
        {/* Right-aligned tools */}
        <div className={styles.sidebarActions}>
          <button
            onClick={resetFilters}
            className={styles.resetBtn}
            title='Reset'
          >
            <RotateCcw size={18} />
          </button>
          <button onClick={onClose} className={styles.closeMobileBtn}>
            <X size={24} />
          </button>
        </div>
      </div>

      <div className={styles.filterScroll}>
        <div className={styles.filterGroup}>
          <p className={styles.groupLabel}>Sort By</p>
          <div
            className={`${styles.interactiveRow} ${sortOrder === 'low-high' ? styles.active : ''}`}
            onClick={() => setSortOrder('low-high')}
          >
            <span>Price: Low to High</span>
          </div>
          <div
            className={`${styles.interactiveRow} ${sortOrder === 'high-low' ? styles.active : ''}`}
            onClick={() => setSortOrder('high-low')}
          >
            <span>Price: High to Low</span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <p className={styles.groupLabel}>Pet Categories</p>
          {Object.keys(menuStructure).map((cat) => (
            <div key={cat}>
              <div
                className={`${styles.interactiveRow} ${selectedCats.includes(cat) ? styles.active : ''}`}
                onClick={() => handleCatToggle(cat)}
              >
                <span>{cat}</span>
                <ChevronRight size={16} className={styles.chevron} />
              </div>

              {selectedCats.includes(cat) && (
                <div className={styles.subContainer}>
                  {[...menuStructure[cat]].map((sub) => (
                    <div
                      key={sub}
                      className={`${styles.subRow} ${selectedSubs.includes(sub) ? styles.activeSub : ''}`}
                      onClick={(e) => {
                        e.stopPropagation(); // Prevents toggling parent category
                        handleSubToggle(sub);
                      }}
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
