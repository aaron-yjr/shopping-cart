import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { products } from "../data/Products";
import { ProductCard } from "../components/ProductCard";
import { genderOf } from "../lib/format";
import { useTitle } from "../lib/useTitle";
import styles from "./ProductPage.module.css";

const SORTS = {
  featured: { label: "Featured", compare: null },
  "price-asc": { label: "Price, low to high", compare: (a, b) => a.price - b.price },
  "price-desc": { label: "Price, high to low", compare: (a, b) => b.price - a.price },
};

const COPY = {
  women: {
    title: "Women",
    lede: "Blazers and suits with a sharp shoulder and an easy drape, from cropped tweeds to long pinstripes.",
  },
  men: {
    title: "Men",
    lede: "Suits in wool, linen and lyocell, cut slim, relaxed or somewhere in between.",
  },
};

export function ProductPage({ gender }) {
  const [sort, setSort] = useState("featured");
  const copy = COPY[gender];
  useTitle(`${copy.title}'s suits`);

  const list = useMemo(() => {
    const filtered = products.filter((p) => genderOf(p) === gender);
    const compare = SORTS[sort].compare;
    return compare ? [...filtered].sort(compare) : filtered;
  }, [gender, sort]);

  return (
    <div className="page">
      <header className={`${styles.head} rise`} key={gender}>
        <div className={styles.headText}>
          <p className="eyebrow">{list.length} pieces</p>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.lede}>{copy.lede}</p>
        </div>
        <label className={styles.sort}>
          <span>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </header>

      <div className={styles.grid}>
        {list.map((product, i) => (
          <ProductCard key={product.id} product={product} eager={i < 4} />
        ))}
      </div>
    </div>
  );
}

ProductPage.propTypes = {
  gender: PropTypes.oneOf(["women", "men"]).isRequired,
};
