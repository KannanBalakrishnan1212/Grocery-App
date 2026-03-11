import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import toast, { Toaster } from "react-hot-toast";

const OnlinePayment = () => {
  const navigate = useNavigate();
  const { clearCart } = useAppContext();
  const [order, setOrder] = useState(null);
  const [paying, setPaying] = useState(false);
  const [selectedUpi, setSelectedUpi] = useState(null);

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("pendingOrder");
    if (!savedOrder) { navigate("/cart"); return; }
    setOrder(JSON.parse(savedOrder));
  }, []);

  if (!order) return null;

  const upiApps = [
    { id: "gpay",    label: "GPay",    color: "#4285F4", letter: "G" },
    { id: "phonepe", label: "PhonePe", color: "#5f259f", letter: "P" },
    { id: "paytm",   label: "Paytm",   color: "#00BAF2", letter: "₱" },
  ];

  const handlePay = async () => {
    if (!selectedUpi) {
      toast.error("Please select a UPI app to continue", { id: "upi-error" });
      return;
    }
    setPaying(true);
    const loadingId = toast.loading("Processing your payment…");
    try {
      await new Promise(r => setTimeout(r, 2000));
      toast.dismiss(loadingId);
      toast.success("", { id: "pay-success" });
      clearCart();
      sessionStorage.removeItem("pendingOrder");
      navigate("/order-success");
    } catch {
      toast.dismiss(loadingId);
      toast.error("Payment failed. Please try again.", { id: "pay-error" });
      setPaying(false);
    }
  };

  return (
    <>
      {/* ── Toaster ── */}
      <Toaster
        position="top-center"
        gutter={10}
        toastOptions={{
          // duration: 5000,
          style: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13.5px",
            fontWeight: "500",
            padding: "13px 18px",
            borderRadius: "14px",
            maxWidth: "380px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          },
          success: {
            style: {
              background: "linear-gradient(135deg, #f0fdf6, #e6f9ef)",
              color: "#14532d",
              border: "1px solid #b6ebd2",
              boxShadow: "0 10px 36px rgba(79,191,139,.22), 0 2px 8px rgba(79,191,139,.10)",
            },
            iconTheme: { primary: "#4fbf8b", secondary: "#fff" },
          },
          error: {
            style: {
              background: "linear-gradient(135deg, #fff5f5, #fef2f2)",
              color: "#7f1d1d",
              border: "1px solid #fecaca",
              boxShadow: "0 10px 36px rgba(239,68,68,.14), 0 2px 8px rgba(239,68,68,.08)",
            },
            iconTheme: { primary: "#ef4444", secondary: "#fff" },
          },
          loading: {
            style: {
              background: "linear-gradient(135deg, #f0fdf6, #e6f9ef)",
              color: "#14532d",
              border: "1px solid #b6ebd2",
              boxShadow: "0 10px 36px rgba(79,191,139,.18)",
            },
            iconTheme: { primary: "#4fbf8b", secondary: "#fff" },
          },
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Syne:wght@700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .pay-root {
          font-family: 'DM Sans', sans-serif;
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100dvh;
          background: #f5faf7;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
        }

        /* ─── LEFT PANEL ─── */
        .left-panel {
          background: linear-gradient(160deg, #4fbf8b 0%, #3aaa77 60%, #2e9167 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 3.5rem;
          position: relative;
          overflow: hidden;
        }

        .deco-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,.08);
          pointer-events: none;
        }
        .dc-1 { width: 340px; height: 340px; top: -120px; right: -100px; }
        .dc-2 { width: 200px; height: 200px; bottom: -60px; left: -60px; }
        .dc-3 { width: 120px; height: 120px; bottom: 120px; right: 40px; background: rgba(255,255,255,.05); }

        .dot-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,.18) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
        }

        .left-content { position: relative; z-index: 2; }

        .store-tag {
          display: inline-flex; align-items: center; gap: 7px;
          background: rgba(255,255,255,.18);
          border: 1px solid rgba(255,255,255,.3);
          color: #fff;
          font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
          padding: 5px 14px; border-radius: 999px;
          margin-bottom: 2rem;
          backdrop-filter: blur(4px);
        }
        .tag-dot {
          width: 6px; height: 6px; background: #fff; border-radius: 50%;
          animation: blink 1.8s ease-in-out infinite;
        }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:.3;} }

        .left-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 3vw, 2.8rem);
          font-weight: 800; color: #fff;
          line-height: 1.18; margin-bottom: 1rem;
        }
        .left-sub {
          font-size: 14px; color: rgba(255,255,255,.75);
          line-height: 1.75; max-width: 320px; margin-bottom: 2.5rem;
        }

        .summary-card {
          background: rgba(255,255,255,.15);
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 20px; padding: 1.4rem 1.5rem;
          backdrop-filter: blur(8px); max-width: 380px;
        }
        .summary-title {
          font-size: 10.5px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: rgba(255,255,255,.65); margin-bottom: .9rem;
        }
        .order-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 7px 0; border-bottom: 1px solid rgba(255,255,255,.12); font-size: 13.5px;
        }
        .order-row:last-of-type { border-bottom: none; }
        .row-name { color: rgba(255,255,255,.8); }
        .row-price { color: #fff; font-weight: 600; font-variant-numeric: tabular-nums; }
        .total-row {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: .9rem; padding-top: .9rem;
          border-top: 1px solid rgba(255,255,255,.25);
        }
        .total-label { font-size: 13px; font-weight: 600; color: rgba(255,255,255,.8); }
        .total-amt { font-family: 'Syne', sans-serif; font-size: 1.55rem; font-weight: 800; color: #fff; }

        .trust-row { display: flex; gap: 1.25rem; margin-top: 2rem; flex-wrap: wrap; }
        .trust-item { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: rgba(255,255,255,.65); }

        /* ─── RIGHT PANEL ─── */
        .right-panel {
          background: #fff;
          display: flex; flex-direction: column;
          justify-content: center; align-items: center;
          padding: 3rem 3.5rem; overflow-y: auto;
        }
        .right-inner { width: 100%; max-width: 360px; }

        .steps { display: flex; align-items: center; gap: 6px; margin-bottom: 2rem; }
        .step { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; letter-spacing: .04em; }
        .step-num {
          width: 22px; height: 22px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 700;
        }
        .step.done .step-num { background: #4fbf8b; color: #fff; }
        .step.done .step-lbl { color: #4fbf8b; }
        .step.active .step-num { background: #4fbf8b; color: #fff; box-shadow: 0 0 0 3px rgba(79,191,139,.2); }
        .step.active .step-lbl { color: #1a1a1a; }
        .step.idle .step-num { background: #f0f0f0; color: #aaa; }
        .step.idle .step-lbl { color: #aaa; }
        .step-sep { flex: 1; height: 1.5px; background: #e8e8e8; min-width: 20px; }
        .step-sep.done-sep { background: #4fbf8b; }

        .right-heading { font-family: 'Syne', sans-serif; font-size: 1.55rem; font-weight: 800; color: #111; margin-bottom: .3rem; }
        .right-sub { font-size: 13px; color: #9ca3af; margin-bottom: 1.75rem; }

        .amount-pill {
          background: linear-gradient(135deg, #f0fdf6, #e6f9ef);
          border: 1.5px solid #b6ebd2; border-radius: 16px;
          padding: 1rem 1.3rem;
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 1.75rem;
        }
        .pill-label { font-size: 11px; color: #6b7280; letter-spacing: .05em; text-transform: uppercase; margin-bottom: 2px; font-weight: 600; }
        .pill-amount { font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 800; color: #4fbf8b; letter-spacing: -.02em; }
        .pill-icon {
          width: 44px; height: 44px; background: #4fbf8b; border-radius: 12px;
          display: flex; align-items: center; justify-content: center; font-size: 20px;
          box-shadow: 0 4px 16px rgba(79,191,139,.35);
        }

        .divider { display: flex; align-items: center; gap: 10px; margin-bottom: 1.25rem; }
        .div-line { flex: 1; height: 1px; background: #f0f0f0; }
        .div-text { font-size: 11px; color: #c0c0c0; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }

        .upi-grid { display: flex; gap: 10px; margin-bottom: 1.75rem; }
        .upi-btn {
          flex: 1; cursor: pointer;
          background: #fafafa; border: 1.5px solid #efefef; border-radius: 14px;
          padding: 13px 8px 11px;
          display: flex; flex-direction: column; align-items: center; gap: 7px;
          transition: all .18s ease; position: relative;
        }
        .upi-btn:hover { border-color: #4fbf8b; background: #f0fdf6; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(79,191,139,.12); }
        .upi-btn.selected { border-color: #4fbf8b; background: #f0fdf6; box-shadow: 0 0 0 3px rgba(79,191,139,.15); }
        .upi-btn.selected::after {
          content: '✓'; position: absolute; top: 6px; right: 8px;
          font-size: 9px; color: #4fbf8b; font-weight: 800;
        }
        .upi-logo {
          width: 36px; height: 36px; border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 800; color: #fff;
        }
        .upi-label { font-size: 11px; font-weight: 500; color: #6b7280; }
        .upi-btn.selected .upi-label { color: #4fbf8b; font-weight: 600; }

        .pay-btn {
          width: 100%; padding: 15px; border: none; border-radius: 14px; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
          background: linear-gradient(135deg, #4fbf8b, #44ae7c); color: #fff;
          box-shadow: 0 6px 24px rgba(79,191,139,.35);
          position: relative; overflow: hidden; transition: all .22s ease;
        }
        .pay-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(79,191,139,.45); }
        .pay-btn:active:not(:disabled) { transform: translateY(0); }
        .pay-btn:disabled { opacity: .65; cursor: not-allowed; }
        .shine {
          position: absolute; top: 0; left: -100%; width: 55%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent);
          animation: sweep 2.8s ease-in-out infinite;
        }
        @keyframes sweep { 0%{left:-100%;} 55%,100%{left:160%;} }
        .btn-inner { display: flex; align-items: center; justify-content: center; gap: 8px; position: relative; z-index: 1; }
        .spinner {
          width: 17px; height: 17px;
          border: 2px solid rgba(255,255,255,.35); border-top-color: #fff;
          border-radius: 50%; animation: spin .7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .back-link {
          display: flex; align-items: center; gap: 5px;
          font-size: 12.5px; color: #9ca3af; cursor: pointer; margin-top: 1.1rem;
          justify-content: center; transition: color .15s; background: none; border: none;
        }
        .back-link:hover { color: #4fbf8b; }

        .secure-row {
          display: flex; align-items: center; justify-content: center; gap: 5px;
          margin-top: .75rem; font-size: 11px; color: #c8c8c8;
        }

        @media (max-width: 768px) {
          .pay-root { grid-template-columns: 1fr; grid-template-rows: auto 1fr; overflow-y: auto; }
          .left-panel { padding: 2rem 1.5rem 1.75rem; }
          .left-heading { font-size: 1.65rem; }
          .summary-card { max-width: 100%; }
          .trust-row { margin-top: 1.5rem; }
          .right-panel { padding: 2rem 1.5rem 3rem; align-items: stretch; }
          .right-inner { max-width: 100%; }
        }
      `}</style>

      <div className="pay-root">

        {/* ── LEFT ── */}
        <div className="left-panel">
          <div className="deco-circle dc-1" />
          <div className="deco-circle dc-2" />
          <div className="deco-circle dc-3" />
          <div className="dot-grid" />
          <div className="left-content">
            <div className="store-tag"><span className="tag-dot" />Secure Checkout</div>
            <h1 className="left-heading">Almost there.<br />Pay &amp; enjoy<br />freshness!</h1>
            <p className="left-sub">Review your order and complete payment instantly. No extra charges, no surprises.</p>
            <div className="summary-card">
              <div className="summary-title">Order Summary</div>
              {order.items?.length > 0 ? (
                order.items.slice(0, 4).map((item, i) => (
                  <div className="order-row" key={i}>
                    <span className="row-name">{item.name}</span>
                    <span className="row-price">₹{item.price}</span>
                  </div>
                ))
              ) : (
                <div className="order-row">
                  <span className="row-name">Your order</span>
                  <span className="row-price">₹{order.amount?.toFixed(2)}</span>
                </div>
              )}
              {order.items?.length > 4 && (
                <div className="order-row">
                  <span style={{color:"rgba(255,255,255,.45)",fontStyle:"italic",fontSize:"12px"}}>
                    +{order.items.length - 4} more items
                  </span>
                </div>
              )}
              <div className="total-row">
                <span className="total-label">Total</span>
                <span className="total-amt">₹{order.amount?.toFixed(2)}</span>
              </div>
            </div>
            <div className="trust-row">
              <div className="trust-item">🔒 SSL Encrypted</div>
              <div className="trust-item">⚡ Instant Confirm</div>
              <div className="trust-item">↩️ Easy Returns</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="right-panel">
          <div className="right-inner">
            <div className="steps">
              <div className="step done"><span className="step-num">✓</span><span className="step-lbl">Cart</span></div>
              <div className="step-sep done-sep" />
              <div className="step done"><span className="step-num">✓</span><span className="step-lbl">Address</span></div>
              <div className="step-sep done-sep" />
              <div className="step active"><span className="step-num">3</span><span className="step-lbl">Payment</span></div>
            </div>

            <h2 className="right-heading">Payment</h2>
            <p className="right-sub">Select a UPI app to pay instantly &amp; securely</p>

            <div className="amount-pill">
              <div>
                <div className="pill-label">Amount to Pay</div>
                <div className="pill-amount">₹{order.amount?.toFixed(2) ?? "0.00"}</div>
              </div>
              <div className="pill-icon">🛒</div>
            </div>

            <div className="divider">
              <div className="div-line" />
              <span className="div-text">Pay via UPI</span>
              <div className="div-line" />
            </div>

            <div className="upi-grid">
              {upiApps.map((app) => (
                <button
                  key={app.id}
                  className={`upi-btn ${selectedUpi === app.id ? "selected" : ""}`}
                  onClick={() => setSelectedUpi(app.id)}
                >
                  <div className="upi-logo" style={{ background: app.color }}>{app.letter}</div>
                  <span className="upi-label">{app.label}</span>
                </button>
              ))}
            </div>

            <button className="pay-btn" onClick={handlePay} disabled={paying}>
              <div className="shine" />
              <div className="btn-inner">
                {paying ? (
                  <><div className="spinner" />Processing…</>
                ) : (
                  <>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="4" width="22" height="16" rx="2"/>
                      <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                    Pay ₹{order.amount?.toFixed(2) ?? "0.00"}
                  </>
                )}
              </div>
            </button>

            <button className="back-link" onClick={() => navigate("/cart")}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to cart
            </button>

            <div className="secure-row">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              256-bit SSL encrypted · Safe &amp; Secure
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OnlinePayment;