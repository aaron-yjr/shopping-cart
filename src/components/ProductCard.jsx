import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import styles from "./ProductCard.module.css";
import { formatPrice, imageSrc } from "../lib/format";

export function ProductCard({ product, eager = false }) {
  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.media}>
        <img
          src={imageSrc(product)}
          alt={product.name}
          width="563"
          height="845"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <span className={styles.quick} aria-hidden="true">
          View
        </span>
      </div>
      <div className={styles.meta}>
        <p className={styles.name}>{product.name}</p>
        <p className={styles.price}>{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  eager: PropTypes.bool,
};
