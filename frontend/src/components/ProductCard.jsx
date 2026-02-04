export default function ProductCard({ product, onAdd }) {
  // ======= THEME: switch between 'blue' | 'emerald' | 'plum' =======
  const PALETTES = {
    blue: {
      // Card
      cardBg: "#0b1220",
      cardGrad: "linear-gradient(180deg, rgba(59,130,246,0.12), rgba(59,130,246,0.02))",
      cardBorder: "rgba(99, 102, 241, 0.35)",
      cardShadow: "0 10px 24px rgba(37, 99, 235, 0.20)",
      cardHoverBorder: "rgba(99, 102, 241, 0.65)",
      cardHoverShadow: "0 14px 30px rgba(37, 99, 235, 0.28)",

      // Title & text
      title: "#e2e8f0",
      text: "rgba(226,232,240,0.78)",

      // Price pill
      priceBg: "rgba(59, 130, 246, 0.18)",
      priceText: "#bfdbfe",
      priceBorder: "rgba(96, 165, 250, 0.45)",

      // Button
      btnBg: "#2563eb",
      btnText: "#ffffff",
      btnBorder: "#2563eb",
      btnHoverBg: "#1d4ed8",
      btnHoverBorder: "#1d4ed8",
      btnShadow: "0 6px 14px rgba(37, 99, 235, 0.35)",
    },
    emerald: {
      cardBg: "#0b1714",
      cardGrad: "linear-gradient(180deg, rgba(16,185,129,0.12), rgba(16,185,129,0.02))",
      cardBorder: "rgba(16,185,129,0.35)",
      cardShadow: "0 10px 24px rgba(5, 150, 105, 0.20)",
      cardHoverBorder: "rgba(16,185,129,0.65)",
      cardHoverShadow: "0 14px 30px rgba(5, 150, 105, 0.28)",

      title: "#e7f3ee",
      text: "rgba(231,243,238,0.82)",

      priceBg: "rgba(16,185,129,0.18)",
      priceText: "#d1fae5",
      priceBorder: "rgba(52,211,153,0.45)",

      btnBg: "#059669",
      btnText: "#ffffff",
      btnBorder: "#059669",
      btnHoverBg: "#047857",
      btnHoverBorder: "#047857",
      btnShadow: "0 6px 14px rgba(5, 150, 105, 0.35)",
    },
    plum: {
      cardBg: "white",
      cardGrad: "linear-gradient(180deg, rgba(147,51,234,0.12), rgba(147,51,234,0.02))",
      cardBorder: "rgba(3, 3, 3, 0.35)",
      cardShadow: "0 10px 24px rgba(147, 51, 234, 0.20)",
      cardHoverBorder: "rgba(168,85,247,0.65)",
      cardHoverShadow: "0 14px 30px rgba(147,51,234,0.28)",

      title: "#0a0a0a",
      text: "rgba(5, 5, 5, 0.82)",

      priceBg: "rgba(5, 5, 5, 0.18)",
      priceText: "#030303",
      priceBorder: "rgba(196,181,253,0.45)",

      btnBg: "#463aed",
      btnText: "#ffffff",
      btnBorder: "#7c3aed",
      btnHoverBg: "#6d28d9",
      btnHoverBorder: "#6d28d9",
      btnShadow: "0 6px 14px rgba(124, 58, 237, 0.35)",
    },
  };

  const theme = PALETTES.plum; // <<< change this to 'blue' | 'emerald' | 'plum'

  // ------- Styles (inline, no functionality change) -------
  const styles = {
    card: {
      background: `${theme.cardBg}`,
      backgroundImage: theme.cardGrad,
      border: `1px solid ${theme.cardBorder}`,
      boxShadow: theme.cardShadow,
      borderRadius: 14,
      transition: "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
    },
    cardHover: {
      transform: "translateY(-2px)",
      borderColor: theme.cardHoverBorder,
      boxShadow: theme.cardHoverShadow,
    },
    body: { padding: "1rem 1rem 0.95rem 1rem" },
    title: {
      color: theme.title,
      fontWeight: 700,
      letterSpacing: 0.2,
      marginBottom: "0.4rem",
    },
    text: {
      color: theme.text,
      fontSize: "0.95rem",
    },
    price: {
      color: theme.priceText,
      backgroundColor: theme.priceBg,
      border: `1px solid ${theme.priceBorder}`,
      fontWeight: 700,
      padding: "0.2rem 0.5rem",
      borderRadius: 10,
      fontSize: "0.9rem",
    },
    btn: {
      color: theme.btnText,
      backgroundColor: theme.btnBg,
      borderColor: theme.btnBorder,
      fontWeight: 700,
      fontSize: "0.9rem",
      padding: "0.35rem 0.6rem",
      borderRadius: 10,
      boxShadow: theme.btnShadow,
      transition: "background-color .18s ease, border-color .18s ease, transform .06s ease",
    },
    btnHover: {
      backgroundColor: theme.btnHoverBg,
      borderColor: theme.btnHoverBorder,
    },
  };

  // Tiny hover helpers for inline styling (no external CSS)
  const withHover = (base, hover) => {
    let isHover = false;
    const handlers = {
      onMouseEnter: (e) => {
        isHover = true;
        Object.assign(e.currentTarget.style, hover);
      },
      onMouseLeave: (e) => {
        isHover = false;
        // Reset to base styles
        Object.keys(hover).forEach((k) => (e.currentTarget.style[k] = base[k]));
      },
    };
    return { style: base, ...handlers };
  };

  return (
    <div className="col">
      <div
        className="card card-product h-100 shadow-sm"
        {...withHover(styles.card, styles.cardHover)}
      >
        <div className="card-body d-flex flex-column" style={styles.body}>
          <h5 className="card-title" style={styles.title}>
            {product.name}
          </h5>

          <p className="card-text flex-grow-1" style={styles.text}>
            {product.description || "—"}
          </p>

          <div className="d-flex align-items-center justify-content-between">
            <span className="fw-bold" style={styles.price}>
              ₹ {Number(product.price).toFixed(2)}
            </span>
            <button
              className="btn btn-primary btn-sm"
              {...withHover(styles.btn, styles.btnHover)}
              onClick={() => onAdd(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}