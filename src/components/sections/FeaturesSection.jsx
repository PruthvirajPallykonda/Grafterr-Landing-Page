import GradientText from '../ui/GradientText'
import Skeleton from '../ui/Skeleton'
import Carousel from '../ui/Carousel'
import styles from './FeaturesSection.module.css'

// Skeleton for the features section
function FeaturesSkeleton() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <Skeleton width="50%" height="48px" borderRadius="12px" />
          <Skeleton width="40%" height="22px" borderRadius="8px" />
          <div className={styles.divider} />
        </div>

        {/* Skeleton cards */}
        <div className={styles.skeletonCards}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.skeletonCard}>
              <Skeleton width="100%" height="200px" borderRadius="16px" />
              <Skeleton width="60%" height="24px" borderRadius="8px" />
              <Skeleton width="100%" height="16px" borderRadius="6px" />
              <Skeleton width="80%" height="16px" borderRadius="6px" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Error state
function FeaturesError({ message, onRetry }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.errorBox}>
          <p className={styles.errorMsg}>⚠️ {message}</p>
          <button className={styles.retryBtn} onClick={onRetry}>
            Try Again
          </button>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection({ featuresData, loading, error, retry }) {
  if (loading) return <FeaturesSkeleton />
  if (error) return <FeaturesError message={error} onRetry={retry} />

  return (
    <section className={styles.section} id="products">
      <div className="container">
        {/* Section header */}
        <div className={`${styles.header} fade-in`}>
          <h2 className={styles.title}>
            {featuresData.title}{' '}
            <GradientText>{featuresData.titleAccent}</GradientText>
          </h2>
          <p className={styles.subtitle}>{featuresData.subtitle}</p>
          <div className={styles.divider} />
        </div>

        {/* Carousel */}
        <div className={`fade-in`}>
          <Carousel
            products={featuresData.products}
            carouselConfig={featuresData.carousel}
          />
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
