import GradientButton from '../ui/GradientButton'
import Skeleton from '../ui/Skeleton'
import styles from './Navbar.module.css'

function Navbar({ navData, loading }) {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`}>
        {/* Logo */}
        <div className={styles.logo}>
          {loading ? (
            <Skeleton width="120px" height="32px" borderRadius="8px" />
          ) : (
            <img
              src={navData.logo.src}
              alt={navData.logo.alt}
              className={styles.logoImage}
            />
          )}
        </div>

        {/* Nav links */}
        <ul className={styles.links}>
          {loading ? (
            <>
              <Skeleton width="70px" height="16px" />
              <Skeleton width="70px" height="16px" />
            </>
          ) : (
            navData.links.map((link) => (
              <li key={link.id}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))
          )}
        </ul>

        {/* CTA */}
        <div className={styles.ctaWrapper}>
          {loading ? (
            <Skeleton width="110px" height="44px" borderRadius="999px" />
          ) : (
            <GradientButton href={navData.cta.href}>
              {navData.cta.label}
            </GradientButton>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
