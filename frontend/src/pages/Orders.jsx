import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Orders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      const list = await api.getOrders(token);
      setOrders(list || []);
    } catch (e) {
      setMsg(e.message);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* ===== Inline CSS (Light theme, no animations) ===== */}
      <style>{`
        /* ==============================
           Orders – Light Theme
           (No functionality changes)
           ============================== */

        /* ---------- LIGHT THEME TOKENS ---------- */
        :root {
          --page-bg: #f7f9fc;                 /* page background */
          --card-bg: #ffffff;                 /* card background */
          --card-border: #e6eaf0;             /* soft border */
          --card-shadow: 0 6px 18px rgba(17, 24, 39, 0.06);

          --text-strong: #0f172a;             /* near-black */
          --text: #334155;                    /* slate-700 */
          --text-muted: #64748b;              /* slate-500 */
          --divider: #e5e7eb;                 /* neutral divider */

          --accent: #2563eb;                  /* blue-600 */
          --accent-soft: #e8f0fe;             /* soft blue background */
          --accent-border: #c7d2fe;           /* light blue border */
          --accent-contrast: #1e3a8a;         /* blue-800 for text on soft bg */

          --info-bg: #eff6ff;                 /* alert info bg */
          --info-border: #bfdbfe;             /* alert info border */
          --info-text: #1e40af;               /* alert info text */

          --badge-bg: #eef2ff;                /* badge bg (indigo-50) */
          --badge-border: #c7d2fe;            /* badge border (indigo-200) */
          --badge-text: #312e81;              /* badge text (indigo-900) */

          --radius-card: 14px;
          --radius-badge: 12px;
        }

        /* Page background (optional; remove if your layout sets it) */
        body {
          background: var(--page-bg);
        }

        .container-narrow {
          max-width: 820px;
        }

        /* Heading */
        .container-narrow > h4 {
          color: var(--text-strong);
          font-weight: 800;
          letter-spacing: .2px;
          margin: 0 0 1rem;
        }

        /* Info alert */
        .container-narrow .alert.alert-info {
          background: var(--info-bg);
          color: var(--info-text);
          border: 1px solid var(--info-border);
          border-radius: var(--radius-card);
          padding: .7rem .9rem;
        }

        /* Empty state */
        .container-narrow .text-muted {
          color: var(--text-muted) !important;
          font-size: .98rem;
        }

        /* Card */
        .container-narrow .card {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          color: var(--text);
          border-radius: var(--radius-card);
          box-shadow: var(--card-shadow);
        }

        .container-narrow .card .card-body {
          padding: 1rem 1.1rem .95rem;
        }

        /* Header row inside card */
        .container-narrow .card .card-body .d-flex.justify-content-between {
          align-items: center;
          gap: 10px;
        }

        /* Order id (left) */
        .container-narrow .card .card-body > .d-flex > div:first-child {
          color: var(--text);
          font-weight: 600;
        }
        .container-narrow .card strong {
          color: var(--text-strong);
          font-weight: 800;
          letter-spacing: .2px;
        }

        /* Total (right) -> soft badge */
        .container-narrow .card .card-body > .d-flex > div:last-child strong {
          display: inline-flex;
          align-items: center;
          gap: .35rem;
          padding: .22rem .6rem;
          background: var(--badge-bg);
          border: 1px solid var(--badge-border);
          color: var(--badge-text);
          border-radius: var(--radius-badge);
        }

        /* Items list */
        .container-narrow .card ul {
          list-style: none;
          padding-left: 0;
          margin: .8rem 0 0 0;
          border-top: 1px solid var(--divider);
          padding-top: .6rem;
        }

        .container-narrow .card ul li {
          position: relative;
          padding-left: 1.1rem;
          color: var(--text);
          margin-bottom: .35rem;
          line-height: 1.5;
          font-size: .98rem;
        }

        /* Simple, light list markers */
        .container-narrow .card ul li::before {
          content: "";
          position: absolute;
          left: .35rem;
          top: .58rem;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
          opacity: .75;
        }

        /* Emphasis on bold numbers */
        .container-narrow .card ul li strong,
        .container-narrow .card .fw-bold {
          color: var(--text-strong);
        }

        /* Stack spacing */
        .container-narrow .d-flex.flex-column.gap-2 > .card + .card {
          margin-top: .4rem;
        }

        /* Subtle emphasis row: turn the top row into soft-accent panel if desired */
        .container-narrow .card .card-body > .d-flex {
          background: var(--accent-soft);
          border: 1px solid var(--accent-border);
          color: var(--accent-contrast);
          border-radius: 10px;
          padding: .35rem .55rem;
        }

        /* Responsive */
        @media (max-width: 576px) {
          .container-narrow .card .card-body .d-flex.justify-content-between {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          .container-narrow .card .card-body {
            padding: .9rem .9rem .85rem;
          }
        }
      `}</style>

      {/* ===== Markup: unchanged ===== */}
      <div className="container container-narrow">
        <h4>Your Orders</h4>

        {msg && <div className="alert alert-info">{msg}</div>}

        {!orders.length ? (
          <p className="text-muted">No orders yet.</p>
        ) : (
          <div className="d-flex flex-column gap-2">
            {orders.map((o) => (
              <div className="card" key={o.id}>
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      Order <strong>#{o.id}</strong>
                    </div>
                    <div>
                      <strong>Total: ₹ {Number(o.total_amount).toFixed(2)}</strong>
                    </div>
                  </div>
                  <ul className="mt-2 mb-0">
                    {o.items.map((i, idx) => (
                      <li key={idx}>
                        Product {i.product_id} × {i.quantity} @ ₹{" "}
                        {Number(i.unit_price).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
