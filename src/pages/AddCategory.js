import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BarChart/AddCategory.css";

export default function AddCategory() {
  const token = "34|aZU2vxFzktHZcyyLWletpzbszwnNwa3Gh6xhEK960c5cc3eb";
  const navigate = useNavigate();

  const [color, setColors] = useState([]);
  const [category, setCategory] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [specifications, setSpecifications] = useState([]);

  const [showInput, setShowInput] = useState({
    category: false,
    color: false,
    size: false,
    spec: false,
  });

  const [inputs, setInputs] = useState({
    category: "",
    color: "",
    size: "",
    spec: ""
  });

  const fetchAll = async () => {
    try {
      const [cat, col, siz, spec] = await Promise.all([
        fetch("https://kalkideals.com/api/admin/categories", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("https://kalkideals.com/api/admin/colors", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("https://kalkideals.com/api/admin/sizes", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("https://kalkideals.com/api/admin/specifications", { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      const catJson = await cat.json();
      const colJson = await col.json();
      const sizJson = await siz.json();
      const specJson = await spec.json();

      setCategory(catJson.categories || []);
      setColors(colJson.colors || []);
      setSizes(sizJson.sizes || []);
      setSpecifications(specJson.specifications || []);
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAdd = async (type) => {
    const value = inputs[type].trim();
    if (!value) return alert("Enter a valid value.");

    let url = "";
    let body = {};

    if (type === "category") { url = "https://kalkideals.com/api/admin/add-category"; body = { categories: [value] }; }
    if (type === "color") { url = "https://kalkideals.com/api/admin/add-color"; body = { colors: [value] }; }
    if (type === "size") { url = "https://kalkideals.com/api/admin/add-size"; body = { sizes: [value] }; }
    if (type === "spec") { url = "https://kalkideals.com/api/admin/add-specification"; body = { specifications: [value] }; }

    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (data.status) {
      alert("Added Successfully!");
      setInputs((prev) => ({ ...prev, [type]: "" }));
      setShowInput((prev) => ({ ...prev, [type]: false }));
      fetchAll();
    } else {
      alert("Failed to add: " + JSON.stringify(data));
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Delete this item?")) return;

    let url = "";
    if (type === "category") url = `https://kalkideals.com/api/admin/delete-category/${id}`;
    if (type === "color") url = `https://kalkideals.com/api/admin/delete-color/${id}`;
    if (type === "size") url = `https://kalkideals.com/api/admin/delete-size/${id}`;
    if (type === "spec") url = `https://kalkideals.com/api/admin/delete-specification/${id}`;

    await fetch(url, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    fetchAll();
  };

  const renderSection = (title, type, items, displayKey) => (
    <div className="section">
      <h3>{title}</h3>

      <div className="options">
        {items.map((item) => (
          <div className="option-item" key={item.id}>
            <span>{item[displayKey]}</span>
            <button className="delete-hover-btn" onClick={() => handleDelete(type, item.id)}>❌</button>
          </div>
        ))}
      </div>

      {showInput[type] ? (
        <>
          <input
            className="input-box"
            value={inputs[type]}
            autoFocus
            onChange={(e) => setInputs({ ...inputs, [type]: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleAdd(type)}
            placeholder={`Enter ${title.toLowerCase()}...`}
          />
          <button className="btn" onClick={() => handleAdd(type)}>Submit</button>
          <button
            className="btn cancel-btn"
            onClick={() => setShowInput(prev => ({ ...prev, [type]: false }))}
          >
            Cancel
          </button>
        </>
      ) : (
        <button className="add-btn" onClick={() => setShowInput(prev => ({ ...prev, [type]: true }))}>
          Add {title}
        </button>
      )}
    </div>
  );

  return (
    <div className="add-category-container">
      <h2 className="page-title">Manage Category</h2>
      <div className="nav">
        <h3>Add category</h3>
        <button onClick={()=> navigate("/dashboard")} className="btn">Done</button>
      </div>

      {renderSection("Category", "category", category, "cetegory")}
      {renderSection("Colors", "color", color, "color")}
      {renderSection("Sizes", "size", sizes, "size")}
      {renderSection("Specifications", "spec", specifications, "specification")}
    </div>
  );
}
