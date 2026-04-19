import styles from './Skeleton.module.css'

const widthClassMap = {
  '100%': styles.widthFull,
  '90%': styles.width90,
  '80%': styles.width80,
  '70%': styles.width70,
  '60%': styles.width60,
  '50%': styles.width50,
  '40%': styles.width40,
  '150px': styles.width150,
  '120px': styles.width120,
  '110px': styles.width110,
  '70px': styles.width70px,
}

const heightClassMap = {
  '1rem': styles.heightBase,
  '16px': styles.height16,
  '20px': styles.height20,
  '22px': styles.height22,
  '24px': styles.height24,
  '32px': styles.height32,
  '44px': styles.height44,
  '48px': styles.height48,
  '52px': styles.height52,
  '56px': styles.height56,
  '200px': styles.height200,
}

const radiusClassMap = {
  '6px': styles.radius6,
  '8px': styles.radius8,
  '12px': styles.radius12,
  '16px': styles.radius16,
  '999px': styles.radiusPill,
}

function Skeleton({ width, height, borderRadius, className }) {
  const widthClass = widthClassMap[width || '100%'] || styles.widthFull
  const heightClass = heightClassMap[height || '1rem'] || styles.heightBase
  const radiusClass = radiusClassMap[borderRadius || '6px'] || styles.radius6

  return (
    <div
      className={`${styles.skeleton} ${widthClass} ${heightClass} ${radiusClass} ${className || ''}`}
    />
  )
}

export default Skeleton
