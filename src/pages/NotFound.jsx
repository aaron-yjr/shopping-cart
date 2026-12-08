import { Link } from "react-router-dom";
import styles from "./Cart.module.css";

export function NotFound() {
  return (
    <div className={`page ${styles.empty} rise`}>
      <p className="eyebrow">404</p>
      <h1 className={styles.emptyTitle}>We couldn&rsquo;t find that page.</h1>
      <p className={styles.emptyText}>It may have sold out, or the link is wrong.</p>
      <div className={styles.emptyActions}>
        <Link to="/" className="btn">
          Back to the shop
        </Link>
      </div>
    </div>
  );
}
