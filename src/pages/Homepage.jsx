import { Link } from "react-router-dom";
import styles from "./Homepage.module.css";
import { products } from "../data/Products";
import { ProductCard } from "../components/ProductCard";
import { ArrowIcon } from "../components/Icons";
import { formatPrice, imageSrc } from "../lib/format";
import { useTitle } from "../lib/useTitle";

const FEATURED_IDS = [22, 6, 16, 9];
const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id));
const spotlight = products.find((p) => p.id === 23);

const PROMISES = [
  { title: "Free alterations", text: "Hems and sleeves adjusted to fit, on every piece." },
  { title: "Sizes S to XL", text: "Every cut comes in four sizes, for women and men." },
  { title: "30-day returns", text: "Changed your mind? Send it back within a month." },
];

export function Homepage() {
  useTitle(null);

  return (
    <>
      <section className={`page ${styles.hero}`}>
        <div className={`${styles.heroText} rise`}>
          <p className="eyebrow">The autumn edit · {products.length} pieces</p>
          <h1 className={styles.heroTitle}>
            Tailoring that <em>moves</em> with you.
          </h1>
          <p className={styles.heroLede}>
            Suits and blazers cut for real days, from the first meeting to the last dinner. Considered fabrics, clean
            lines, nothing you don&rsquo;t need.
          </p>
          <div className={styles.heroActions}>
            <Link to="/women" className="btn">
              Shop women
            </Link>
            <Link to="/men" className="btn btn-ghost">
              Shop men
            </Link>
          </div>
        </div>

        <div className={styles.heroMedia}>
          <img
            className={`${styles.heroImgA} rise`}
            src={imageSrc(spotlight)}
            alt={`Woman wearing the ${spotlight.name}`}
            width="563"
            height="845"
          />
          <img
            className={`${styles.heroImgB} rise`}
            src="/img/homepage/homepage-m.webp"
            alt="Man in a charcoal three-piece suit"
            width="500"
            height="750"
          />
          <Link to={`/product/${spotlight.id}`} className={`${styles.spotlight} rise`}>
            <span className={styles.spotlightText}>
              <span className={styles.spotlightLabel}>Get this look</span>
              <span className={styles.spotlightName}>{spotlight.name}</span>
              <span className={styles.spotlightPrice}>{formatPrice(spotlight.price)}</span>
            </span>
            <span className={styles.spotlightArrow}>
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </section>

      <section className={`page ${styles.categories}`} aria-label="Shop by category">
        <Link to="/women" className={styles.category}>
          <img src="/img/suits/openCroppedBlazer.webp" alt="" loading="lazy" width="563" height="845" />
          <span className={styles.categoryText}>
            <span className={styles.categoryTitle}>Women</span>
            <span className={styles.categoryCta}>
              Blazers and suits <ArrowIcon />
            </span>
          </span>
        </Link>
        <Link to="/men" className={styles.category}>
          <img src="/img/suits/texturedWoolBlendSuit.webp" alt="" loading="lazy" width="563" height="845" />
          <span className={styles.categoryText}>
            <span className={styles.categoryTitle}>Men</span>
            <span className={styles.categoryCta}>
              Suits for every day <ArrowIcon />
            </span>
          </span>
        </Link>
      </section>

      <section className={`page ${styles.section}`} aria-labelledby="new-heading">
        <div className={styles.sectionHead}>
          <h2 id="new-heading" className={styles.sectionTitle}>
            New this season
          </h2>
          <Link to="/women" className="link">
            See everything
          </Link>
        </div>
        <div className={styles.grid}>
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={`page ${styles.promises}`} aria-label="Why Suit Savvy">
        {PROMISES.map((p, i) => (
          <div key={p.title} className={styles.promise}>
            <span className={styles.promiseIndex}>0{i + 1}</span>
            <h3 className={styles.promiseTitle}>{p.title}</h3>
            <p className={styles.promiseText}>{p.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
