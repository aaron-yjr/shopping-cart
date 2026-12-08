import { Link, NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import { useCart } from "../context/useCart";
import { CartIcon } from "./Icons";

export function Header() {
  const { itemCount } = useCart();
  const navClass = ({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink);

  return (
    <header className={styles.header}>
      <div className={`page ${styles.inner}`}>
        <nav className={styles.nav} aria-label="Shop">
          <NavLink to="/women" className={navClass}>
            Women
          </NavLink>
          <NavLink to="/men" className={navClass}>
            Men
          </NavLink>
        </nav>

        <Link to="/" className={styles.wordmark} aria-label="Suit Savvy home">
          Suit <em>Savvy</em>
        </Link>

        <Link to="/cart" className={styles.cartLink} aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}>
          <CartIcon />
          <span className={styles.cartLabel}>Cart</span>
          <span className={styles.count} data-empty={itemCount === 0}>
            {itemCount}
          </span>
        </Link>
      </div>
    </header>
  );
}
