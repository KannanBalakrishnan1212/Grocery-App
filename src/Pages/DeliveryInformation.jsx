import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import toast, { Toaster } from "react-hot-toast";

const DeliveryInformation = () => {
  const navigate = useNavigate();
  const { cartItems, getCartAmount } = useAppContext();

  const [form, setForm] = useState({
    firstName: "", lastName: "",
    email: "", phone: "",
    address: "", city: "",
    state: "", pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const states = [
    "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
    "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
    "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
    "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
    "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
    "Andaman & Nicobar","Chandigarh","Delhi","Jammu & Kashmir","Ladakh",
    "Lakshadweep","Puducherry",
  ];

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.phone.trim()) e.phone = "Required";
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "10 digits required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state) e.state = "Required";
    if (!form.pincode.trim()) e.pincode = "Required";
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = "6 digits required";
    return e;
  };

  const handleChange = (field, value) => {
    setForm(p => ({ ...p, [field]: value }));
    if (errors[field]) setErrors(p => ({ ...p, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      toast.error("Please fill all required fields correctly", { id: "form-error" });
      return;
    }
    setSubmitting(true);
    const loadingId = toast.loading("Saving delivery details…");
    try {
      await new Promise(r => setTimeout(r, 900));
      const amount = getCartAmount ? getCartAmount() : 0;
      const pendingOrder = {
        deliveryInfo: form,
        items: cartItems || [],
        amount,
      };
      sessionStorage.setItem("pendingOrder", JSON.stringify(pendingOrder));
      toast.dismiss(loadingId);
      toast.success("Details saved! Proceeding to payment 🎉", { id: "saved" });
      await new Promise(r => setTimeout(r, 900));
      navigate("/online-payment");
    } catch {
      toast.dismiss(loadingId);
      toast.error("Something went wrong. Try again.", { id: "err" });
      setSubmitting(false);
    }
  };

  const fields = [
    { key: "firstName",  label: "First Name",    type: "text",  placeholder: "Arjun",           half: true },
    { key: "lastName",   label: "Last Name",     type: "text",  placeholder: "Sharma",          half: true },
    { key: "email",      label: "Email Address", type: "email", placeholder: "arjun@email.com", half: false },
    { key: "phone",      label: "Phone Number",  type: "tel",   placeholder: "9876543210",      half: false },
    { key: "address",    label: "Street Address",type: "text",  placeholder: "123, MG Road, Apt 4B", half: false },
    { key: "city",       label: "City",          type: "text",  placeholder: "Mumbai",          half: true },
    { key: "pincode",    label: "PIN Code",      type: "text",  placeholder: "400001",          half: true },
  ];

  return (
    <>
      <Toaster
        position="top-center"
        gutter={10}
        toastOptions={{
          style: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13.5px",
            fontWeight: "500",
            padding: "13px 18px",
            borderRadius: "14px",
            maxWidth: "380px",
          },
          success: {
            style: {
              background: "linear-gradient(135deg,#f0fdf6,#e6f9ef)",
              color: "#14532d",
              border: "1px solid #b6ebd2",
              boxShadow: "0 10px 36px rgba(79,191,139,.22)",
            },
            iconTheme: { primary: "#4fbf8b", secondary: "#fff" },
          },
          error: {
            style: {
              background: "linear-gradient(135deg,#fff5f5,#fef2f2)",
              color: "#7f1d1d",
              border: "1px solid #fecaca",
              boxShadow: "0 10px 36px rgba(239,68,68,.14)",
            },
            iconTheme: { primary: "#ef4444", secondary: "#fff" },
          },
          loading: {
            style: {
              background: "linear-gradient(135deg,#f0fdf6,#e6f9ef)",
              color: "#14532d",
              border: "1px solid #b6ebd2",
            },
            iconTheme: { primary: "#4fbf8b", secondary: "#fff" },
          },
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .di-root {
          font-family: 'DM Sans', sans-serif;
          position: fixed; inset: 0;
          width: 100vw; height: 100dvh;
          background: #f5faf7;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
        }

        /* ── LEFT ── */
        .di-left {
          background: linear-gradient(160deg,#4fbf8b 0%,#3aaa77 60%,#2e9167 100%);
          display: flex; flex-direction: column; justify-content: center;
          padding: 4rem 3.5rem; position: relative; overflow: hidden;
        }
        .deco-circle { position:absolute; border-radius:50%; background:rgba(255,255,255,.08); pointer-events:none; }
        .dc-1 { width:340px;height:340px;top:-120px;right:-100px; }
        .dc-2 { width:200px;height:200px;bottom:-60px;left:-60px; }
        .dc-3 { width:120px;height:120px;bottom:120px;right:40px;background:rgba(255,255,255,.05); }
        .dot-grid {
          position:absolute;inset:0;pointer-events:none;
          background-image:radial-gradient(circle,rgba(255,255,255,.18) 1px,transparent 1px);
          background-size:28px 28px;
        }
        .di-left-content { position:relative;z-index:2; }

        .store-tag {
          display:inline-flex;align-items:center;gap:7px;
          background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3);
          color:#fff;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
          padding:5px 14px;border-radius:999px;margin-bottom:2rem;backdrop-filter:blur(4px);
        }
        .tag-dot { width:6px;height:6px;background:#fff;border-radius:50%;animation:blink 1.8s ease-in-out infinite; }
        @keyframes blink { 0%,100%{opacity:1;}50%{opacity:.3;} }

        .di-heading {
          font-family:'Syne',sans-serif;
          font-size:clamp(2rem,3vw,2.8rem);font-weight:800;color:#fff;
          line-height:1.18;margin-bottom:1rem;
        }
        .di-sub { font-size:14px;color:rgba(255,255,255,.75);line-height:1.75;max-width:320px;margin-bottom:2.5rem; }

        /* delivery info card */
        .info-card {
          background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.25);
          border-radius:20px;padding:1.4rem 1.5rem;backdrop-filter:blur(8px);max-width:380px;
        }
        .info-card-title {
          font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
          color:rgba(255,255,255,.65);margin-bottom:1rem;
        }
        .info-row {
          display:flex;align-items:flex-start;gap:10px;
          padding:8px 0;border-bottom:1px solid rgba(255,255,255,.12);
        }
        .info-row:last-child { border-bottom:none;padding-bottom:0; }
        .info-icon { font-size:15px;margin-top:1px;flex-shrink:0; }
        .info-body {}
        .info-label { font-size:10px;color:rgba(255,255,255,.5);font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px; }
        .info-value { font-size:13px;color:#fff;font-weight:500; }

        .trust-row { display:flex;gap:1.25rem;margin-top:2rem;flex-wrap:wrap; }
        .trust-item { display:flex;align-items:center;gap:6px;font-size:11.5px;color:rgba(255,255,255,.65); }

        /* ── RIGHT ── */
        .di-right {
          background:#fff;
          display:flex;flex-direction:column;align-items:center;
          padding:2rem 3rem 2rem;overflow-y:auto;
        }
        .di-right-inner { width:100%;max-width:400px; }

        /* steps */
        .steps { display:flex;align-items:center;gap:6px;margin-bottom:1.75rem; }
        .step { display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;letter-spacing:.04em; }
        .step-num {
          width:22px;height:22px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;
        }
        .step.done .step-num { background:#4fbf8b;color:#fff; }
        .step.done .step-lbl { color:#4fbf8b; }
        .step.active .step-num { background:#4fbf8b;color:#fff;box-shadow:0 0 0 3px rgba(79,191,139,.2); }
        .step.active .step-lbl { color:#1a1a1a; }
        .step.idle .step-num { background:#f0f0f0;color:#aaa; }
        .step.idle .step-lbl { color:#aaa; }
        .step-sep { flex:1;height:1.5px;background:#e8e8e8;min-width:20px; }
        .step-sep.done-sep { background:#4fbf8b; }

        .di-right-heading { font-family:'Syne',sans-serif;font-size:1.55rem;font-weight:800;color:#111;margin-bottom:.25rem; }
        .di-right-sub { font-size:13px;color:#9ca3af;margin-bottom:1.5rem; }

        /* form grid */
        .form-grid { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:1rem; }
        .field-full { grid-column:1/-1; }
        .field-half { grid-column:span 1; }

        .field-wrap { display:flex;flex-direction:column;gap:4px; }
        .field-label { font-size:11.5px;font-weight:600;color:#374151;letter-spacing:.03em; }
        .field-label span { color:#ef4444;margin-left:2px; }

        .field-input, .field-select {
          width:100%;padding:10px 13px;
          border:1.5px solid #e5e7eb;border-radius:10px;
          font-family:'DM Sans',sans-serif;font-size:13.5px;color:#111;
          background:#fafafa;outline:none;
          transition:border-color .18s,box-shadow .18s,background .18s;
          appearance:none;
        }
        .field-input::placeholder { color:#c4c4c4; }
        .field-input:focus, .field-select:focus {
          border-color:#4fbf8b;background:#fff;
          box-shadow:0 0 0 3px rgba(79,191,139,.12);
        }
        .field-input.err, .field-select.err { border-color:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,.1); }
        .field-error { font-size:10.5px;color:#ef4444;font-weight:500; }

        .select-wrap { position:relative; }
        .select-wrap::after {
          content:"▾";position:absolute;right:12px;top:50%;transform:translateY(-50%);
          color:#9ca3af;font-size:12px;pointer-events:none;
        }
        .field-select { padding-right:30px;cursor:pointer; }
        .field-select option { color:#111; }

        /* submit */
        .submit-btn {
          width:100%;padding:14px;border:none;border-radius:14px;cursor:pointer;
          font-family:'DM Sans',sans-serif;font-size:15px;font-weight:600;
          background:linear-gradient(135deg,#4fbf8b,#44ae7c);color:#fff;
          box-shadow:0 6px 24px rgba(79,191,139,.35);
          position:relative;overflow:hidden;transition:all .22s ease;
          margin-top:4px;
        }
        .submit-btn:hover:not(:disabled) { transform:translateY(-2px);box-shadow:0 12px 32px rgba(79,191,139,.45); }
        .submit-btn:active:not(:disabled) { transform:translateY(0); }
        .submit-btn:disabled { opacity:.65;cursor:not-allowed; }
        .shine {
          position:absolute;top:0;left:-100%;width:55%;height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent);
          animation:sweep 2.8s ease-in-out infinite;
        }
        @keyframes sweep { 0%{left:-100%;}55%,100%{left:160%;} }
        .btn-inner { display:flex;align-items:center;justify-content:center;gap:8px;position:relative;z-index:1; }
        .spinner { width:17px;height:17px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite; }
        @keyframes spin { to{transform:rotate(360deg);} }

        .back-link {
          display:flex;align-items:center;gap:5px;
          font-size:12.5px;color:#9ca3af;cursor:pointer;margin-top:.9rem;
          justify-content:center;transition:color .15s;background:none;border:none;
          font-family:'DM Sans',sans-serif;
        }
        .back-link:hover { color:#4fbf8b; }

        .secure-row {
          display:flex;align-items:center;justify-content:center;gap:5px;
          margin-top:.6rem;font-size:11px;color:#c8c8c8;
        }

        @media (max-width: 768px) {
          .di-root { grid-template-columns:1fr;grid-template-rows:auto 1fr;overflow-y:auto; }
          .di-left { padding:2rem 1.5rem 1.75rem; }
          .di-heading { font-size:1.65rem; }
          .info-card { max-width:100%; }
          .di-right { padding:2rem 1.5rem 3rem;align-items:stretch; }
          .di-right-inner { max-width:100%; }
          .form-grid { grid-template-columns:1fr; }
          .field-half { grid-column:1/-1; }
        }
      `}</style>

      <div className="di-root">

        {/* ── LEFT ── */}
        <div className="di-left">
          <div className="deco-circle dc-1" />
          <div className="deco-circle dc-2" />
          <div className="deco-circle dc-3" />
          <div className="dot-grid" />
          <div className="di-left-content">
            <div className="store-tag"><span className="tag-dot" />Delivery Details</div>
            <h1 className="di-heading">Where should<br />we deliver<br />your order?</h1>
            <p className="di-sub">Fill in your delivery address and we'll get your fresh order to your doorstep.</p>

            <div className="info-card">
              <div className="info-card-title">Why we need this</div>
              <div className="info-row">
                <span className="info-icon">📦</span>
                <div className="info-body">
                  <div className="info-label">Delivery</div>
                  <div className="info-value">We deliver to your exact address</div>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon">📱</span>
                <div className="info-body">
                  <div className="info-label">Updates</div>
                  <div className="info-value">SMS & call for order tracking</div>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon">📧</span>
                <div className="info-body">
                  <div className="info-label">Confirmation</div>
                  <div className="info-value">Order receipt sent to your email</div>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon">🔒</span>
                <div className="info-body">
                  <div className="info-label">Privacy</div>
                  <div className="info-value">Your data is never shared or sold</div>
                </div>
              </div>
            </div>

            <div className="trust-row">
              <div className="trust-item">🚚 Fast Delivery</div>
              <div className="trust-item">📍 Live Tracking</div>
              <div className="trust-item">✅ Verified Address</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="di-right">
          <div className="di-right-inner">

            {/* Steps */}
            <div className="steps">
              <div className="step done"><span className="step-num">✓</span><span className="step-lbl">Cart</span></div>
              <div className="step-sep done-sep" />
              <div className="step active"><span className="step-num">2</span><span className="step-lbl">Address</span></div>
              <div className="step-sep" />
              <div className="step idle"><span className="step-num">3</span><span className="step-lbl">Payment</span></div>
            </div>

            <h2 className="di-right-heading">Delivery Info</h2>
            <p className="di-right-sub">Enter your shipping address to continue</p>

            <div className="form-grid">
              {fields.map(({ key, label, type, placeholder, half }) => (
                <div key={key} className={`field-wrap ${half ? "field-half" : "field-full"}`}>
                  <label className="field-label">{label}<span>*</span></label>
                  <input
                    className={`field-input${errors[key] ? " err" : ""}`}
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={e => handleChange(key, e.target.value)}
                    onFocus={() => setFocusedField(key)}
                    onBlur={() => setFocusedField(null)}
                  />
                  {errors[key] && <span className="field-error">⚠ {errors[key]}</span>}
                </div>
              ))}

              {/* State dropdown */}
              <div className="field-wrap field-full">
                <label className="field-label">State<span>*</span></label>
                <div className="select-wrap">
                  <select
                    className={`field-select${errors.state ? " err" : ""}`}
                    value={form.state}
                    onChange={e => handleChange("state", e.target.value)}
                  >
                    <option value="">Select State / UT</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                {errors.state && <span className="field-error">⚠ {errors.state}</span>}
              </div>
            </div>

            <button className="submit-btn" onClick={handleSubmit} disabled={submitting}>
              <div className="shine" />
              <div className="btn-inner">
                {submitting ? (
                  <><div className="spinner" />Saving…</>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                    Continue to Payment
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

export default DeliveryInformation;