import styles from './GradientButton.module.css'

function GradientButton({ children, href, onClick }) {
  if (href) {
    return (
      <a href={href} className={styles.button}>
        {children}
      </a>
    )
  }
  return (
    <button className={styles.button} onClick={onClick}>
      {children}
    </button>
  )
}

export default GradientButton
