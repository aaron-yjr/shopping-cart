import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/Products";
import { useCart } from "../context/useCart";
import { ProductCard } from "../components/ProductCard";
import { CheckIcon } from "../components/Icons";
import { formatPrice, genderOf, imageSrc } from "../lib/format";
import { useTitle } from "../lib/useTitle";
import { NotFound } from "./NotFound";
import styles from "./ProductDetails.module.css";

const SIZES = ["S", "M", "L", "XL"];

export function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));
  useTitle(product?.name ?? "Not found");

  if (!product) return <NotFound />;
  return <Details key={product.id} product={product} />;
}

function Details({ product }) {
  const { addItemToCart } = useCart();
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);

  const gender = genderOf(product);
  const related = products.filter((p) => genderOf(p) === gender && p.id !== product.id).slice(0, 4);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 4000);
    return () => clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    if (!size) {
      setNeedSize(true);
      return;
    }
    addItemToCart(product, size);
    setAdded(true);
  };

  const pickSize = (s) => {
    setSize(s);
    setNeedSize(false);
  };

  return (
    <div className="page">
      <div className={styles.layout}>
        <div className={`${styles.media} rise`}>
          <img src={imageSrc(product)} alt={product.name} width="563" height="845" />
        </div>

        <div className={`${styles.info} rise`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link to={`/${gender}`} className="link">
              {gender === "women" ? "Women" : "Men"}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={styles.description}>{product.description}</p>

          <fieldset className={styles.sizes}>
            <legend className={styles.sizesLegend}>
              Size
              {needSize && (
                <span className={styles.sizeHint} role="alert">
                  Pick a size first
                </span>
              )}
            </legend>
            <div className={styles.sizeRow} data-invalid={needSize}>
              {SIZES.map((s) => (
                <label key={s} className={styles.size}>
                  <input
                    type="radio"
                    name="size"
                    value={s}
                    checked={size === s}
                    onChange={() => pickSize(s)}
                    className="sr-only"
                  />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="button" className="btn btn-block" onClick={handleAdd}>
            {size ? `Add to cart · ${size}` : "Add to cart"}
          </button>

          <div className={styles.added} data-show={added} aria-live="polite">
            {added && (
              <>
                <span className={styles.addedIcon}>
                  <CheckIcon />
                </span>
                <span>
                  Added {product.name}, size {size}.
                </span>
                <Link to="/cart" className="link">
                  View cart
                </Link>
              </>
            )}
          </div>

          <ul className={styles.perks}>
            <li>Free alterations on hems and sleeves</li>
            <li>Ships in 2–4 working days</li>
            <li>Free returns within 30 days</li>
          </ul>
        </div>
      </div>

      <section className={styles.related} aria-labelledby="related-heading">
        <h2 id="related-heading" className={styles.relatedTitle}>
          You might also like
        </h2>
        <div className={styles.relatedGrid}>
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

Details.propTypes = ProductCard.propTypes;
