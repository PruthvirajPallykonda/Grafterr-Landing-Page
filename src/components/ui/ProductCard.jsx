import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const themeClass = styles[product.id]

  return (
    <div className={`${styles.card} ${themeClass}`}>
      <div className={styles.accent} />

      <span className={styles.tag}>
        {product.tag}
      </span>

      <div className={styles.imageWrapper}>
        <div className={styles.imageBg}>
          <img
            src={product.image}
            alt={product.name}
            className={styles.image}
          />
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <ul className={styles.features}>
          {product.features.map((feature, i) => (
            <li key={i} className={styles.featureItem}>
              <span className={styles.dot} />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ProductCard
