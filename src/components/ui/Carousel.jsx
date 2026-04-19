import { useState, useEffect } from 'react'
import useCarousel from '../../hooks/useCarousel'
import ProductCard from './ProductCard'
import styles from './Carousel.module.css'

function getItemsPerView(config) {
  const width = window.innerWidth
  if (width >= 1024) return config.desktop
  if (width >= 640) return config.tablet
  return config.mobile
}

function Carousel({ products, carouselConfig }) {
  const [itemsPerView, setItemsPerView] = useState(() =>
    getItemsPerView(carouselConfig.itemsPerView)
  )

  useEffect(() => {
    function handleResize() {
      setItemsPerView(getItemsPerView(carouselConfig.itemsPerView))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [carouselConfig])

  const {
    currentIndex,
    goNext,
    goPrev,
    isAtStart,
    isAtEnd,
    handleTouchStart,
    handleTouchEnd,
  } = useCarousel(products.length, itemsPerView)

  const itemsClass = styles[`items${itemsPerView}`]
  const translateClass = styles[`translate${currentIndex}`]

  return (
    <div className={styles.carouselWrapper}>
      <div
        className={styles.track}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className={`${styles.inner} ${itemsClass} ${translateClass}`}>
          {products.map((product) => (
            <div key={product.id} className={`${styles.slide} ${itemsClass}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {carouselConfig.showArrows && (
        <div className={styles.arrows}>
          <button
            className={`${styles.arrow} ${isAtStart ? styles.disabled : ''}`}
            onClick={goPrev}
            disabled={isAtStart}
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className={`${styles.arrow} ${isAtEnd ? styles.disabled : ''}`}
            onClick={goNext}
            disabled={isAtEnd}
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

export default Carousel
