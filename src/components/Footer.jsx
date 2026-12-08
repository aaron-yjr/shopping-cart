import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`page ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.wordmark}>
            Suit <em>Savvy</em>
          </p>
          <p className={styles.note}>A demo store built with React. No real orders are taken.</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          <Link to="/women">Women</Link>
          <Link to="/men">Men</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </div>
    </footer>
  );
}
