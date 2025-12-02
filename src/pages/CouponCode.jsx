import React, { useState } from "react";
import "./BarChart/CouponCode.css"

export default function CouponCode() {
  const [coupon, setCoupon] = useState("");
  const [discountType, setDiscountType] = useState("Percentage");
  const [minOrder, setMinOrder] = useState("500");
  const [usage, setUsage] = useState("Single Time");
  const [applyOn, setApplyOn] = useState("All Products");

  const [generated, setGenerated] = useState([
    "Dis1022",
    "Dis0100",
    "New1245",
    "Kal1245",
    "Open42454",
  ]);

  const [copiedCode, setCopiedCode] = useState("");

  const createCoupon = () => {
    if (!coupon.trim()) return;

    setGenerated([coupon, ...generated]);
    setCoupon("");
  };

  const deleteCoupon = (code) => {
    setGenerated(generated.filter((c) => c !== code));
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);

    setTimeout(() => setCopiedCode(""), 1500);
  };

  return (
    <div className="coupon-page">
        <h2 className="heading">Coupon Code</h2>

      {/* Input Row */}
      <div className="input-row">
        <div className="box">
          <label>Coupon Code</label>
          <input
            type="text"
            placeholder="Dis1022"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
          />
        </div>

        <div className="box">
          <label>Discount Type</label>
          <input
            type="text"
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
          />
        </div>

        <div className="box">
          <label>Minimum Order Value</label>
          <input
            type="text"
            value={minOrder}
            onChange={(e) => setMinOrder(e.target.value)}
          />
        </div>

        <div className="box">
          <label>Usage Limit</label>
          <input
            type="text"
            value={usage}
            onChange={(e) => setUsage(e.target.value)}
          />
        </div>

        <div className="box">
          <label>Applicable On</label>
          <input
            type="text"
            value={applyOn}
            onChange={(e) => setApplyOn(e.target.value)}
          />
        </div>

        <div className="box create-btn-box">
          <label>Create Coupon</label>
          <button onClick={createCoupon}>Create</button>
        </div>
      </div>

      {/* Generated List */}
      <h3 className="title">Already Generated Coupon Codes</h3>

      <div className="generated-list">
        {generated.map((code, index) => (
          <div className="generated-item" key={index}>
            <span className="coupon-text">{code}</span>

            {/* Tick Icon on copied */}
            {copiedCode === code && (
              <span className="tick">✔</span>
            )}

            {index === 0 ? (
              <>
                <button className="copy-btn" onClick={() => copyCode(code)}>
                  Copy Code
                </button>
                <button className="delete-btn" onClick={() => deleteCoupon(code)}>
                  Delete
                </button>
              </>
            ) : (
              <>
                <button className="delete-btn" onClick={() => deleteCoupon(code)}>
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
