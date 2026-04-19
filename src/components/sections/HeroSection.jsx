import GradientText from '../ui/GradientText'
import GradientButton from '../ui/GradientButton'
import FloatingShape from '../ui/FloatingShape'
import Skeleton from '../ui/Skeleton'
import styles from './HeroSection.module.css'

// Skeleton shown while data loads
function HeroSkeleton() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.textBlock}>
          <Skeleton width="80%" height="56px" borderRadius="12px" className={styles.skeletonLine} />
          <Skeleton width="60%" height="56px" borderRadius="12px" className={styles.skeletonLine} />
          <Skeleton width="90%" height="20px" borderRadius="8px" className={styles.skeletonLine} />
          <Skeleton width="70%" height="20px" borderRadius="8px" className={styles.skeletonLine} />
          <Skeleton width="150px" height="52px" borderRadius="999px" className={styles.skeletonLine} />
        </div>
      </div>
    </section>
  )
}

// Error state
function HeroError({ message, onRetry }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.content}`}>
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

function HeroSection({ heroData, loading, error, retry }) {
  if (loading) return <HeroSkeleton />
  if (error) return <HeroError message={error} onRetry={retry} />

  return (
    <section className={styles.hero}>
      {heroData.decorativeShapes.map((shape, index) => (
        <div
          key={shape.id}
          className={index === 0 ? styles.shapeTopLeft : styles.shapeBottomRight}
        >
          <FloatingShape
            type={shape.type}
            color={shape.color}
            size={shape.size}
          />
        </div>
      ))}

      <div className={`container ${styles.content}`}>
        <div className={`${styles.textBlock} fade-in`}>
          <h1 className={styles.headline}>
            {heroData.headlinePrefix}{' '}
            <GradientText>{heroData.headlineGradient}</GradientText>
            {heroData.headlineSuffix ? ` ${heroData.headlineSuffix}` : ''}
          </h1>

          <p className={styles.subheadline}>{heroData.subheadline}</p>

          <GradientButton href={heroData.cta.href}>
            {heroData.cta.label}
          </GradientButton>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
