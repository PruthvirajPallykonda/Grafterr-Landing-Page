import styles from './FloatingShape.module.css'

function FloatingShape({ type, color, size, animationClass }) {
  return (
    <div
      className={`${styles.shape} ${styles[type]} ${styles[color]} ${styles[size]} ${styles[animationClass] || ''}`}
    />
  )
}

export default FloatingShape
