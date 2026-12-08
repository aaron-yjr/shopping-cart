const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const formatPrice = (value) => usd.format(value);

export const genderOf = (product) => (product.category.toLowerCase().startsWith("women") ? "women" : "men");

export const imageSrc = (product) => `/img/suits/${product.image}`;
