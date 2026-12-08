import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import { CheckIcon, MinusIcon, PlusIcon } from "../components/Icons";
import { formatPrice, imageSrc } from "../lib/format";
import { useTitle } from "../lib/useTitle";
import styles from "./Cart.module.css";

export function Cart() {
  const { cartItems, itemCount, subtotal, removeItemFromCart, increaseQuantity, decreaseQuantity, clearCart } =
    useCart();
  const [placed, setPlaced] = useState(null);
  useTitle("Your cart");

  const checkout = () => {
    setPlaced({ count: itemCount, total: subtotal });
    clearCart();
  };

  if (placed) {
    return (
      <div className={`page ${styles.empty} rise`}>
        <span className={styles.doneIcon}>
          <CheckIcon width={22} height={22} />
        </span>
        <h1 className={styles.emptyTitle}>Thanks for trying the store.</h1>
        <p className={styles.emptyText}>
          This is a demo, so nothing was charged. Your {placed.count} {placed.count === 1 ? "piece" : "pieces"} (
          {formatPrice(placed.total)}) would be on the way.
        </p>
        <div className={styles.emptyActions}>
          <Link to="/" className="btn">
            Keep browsing
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className={`page ${styles.empty} rise`}>
        <p className="eyebrow">Your cart</p>
        <h1 className={styles.emptyTitle}>Nothing in here yet.</h1>
        <p className={styles.emptyText}>Start with a blazer. Everything else follows.</p>
        <div className={styles.emptyActions}>
          <Link to="/women" className="btn">
            Shop women
          </Link>
          <Link to="/men" className="btn btn-ghost">
            Shop men
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className={`${styles.head} rise`}>
        <h1 className={styles.title}>Your cart</h1>
        <p className={styles.count}>
          {itemCount} {itemCount === 1 ? "piece" : "pieces"}
        </p>
      </header>

      <div className={styles.layout}>
        <ul className={styles.lines}>
          {cartItems.map(({ product, size, quantity }) => (
            <li key={`${product.id}-${size}`} className={styles.line}>
              <Link to={`/product/${product.id}`} className={styles.thumb}>
                <img src={imageSrc(product)} alt="" width="563" height="845" loading="lazy" />
              </Link>

              <div className={styles.lineInfo}>
                <div className={styles.lineTop}>
                  <div>
                    <Link to={`/product/${product.id}`} className={styles.lineName}>
                      {product.name}
                    </Link>
                    <p className={styles.lineMeta}>
                      Size {size} · {formatPrice(product.price)}
                    </p>
                  </div>
                  <p className={styles.lineTotal}>{formatPrice(product.price * quantity)}</p>
                </div>

                <div className={styles.lineBottom}>
                  <div className={styles.stepper} role="group" aria-label={`Quantity of ${product.name}`}>
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(product.id, size)}
                      aria-label={quantity === 1 ? `Remove ${product.name}` : "Decrease quantity"}
                    >
                      <MinusIcon />
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" onClick={() => increaseQuantity(product.id, size)} aria-label="Increase quantity">
                      <PlusIcon />
                    </button>
                  </div>
                  <button type="button" className={styles.remove} onClick={() => removeItemFromCart(product.id, size)}>
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className={styles.summary} aria-label="Order summary">
          <h2 className={styles.summaryTitle}>Summary</h2>
          <dl className={styles.rows}>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>Alterations</dt>
              <dd>Included</dd>
            </div>
            <div className={styles.totalRow}>
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <button type="button" className="btn btn-block" onClick={checkout}>
            Check out
          </button>
          <p className={styles.demoNote}>Demo store. Nothing is charged.</p>
        </aside>
      </div>
    </div>
  );
}
