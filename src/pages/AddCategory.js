import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BarChart/AddCategory.css";

export default function AddCategory() {
  const navigate = useNavigate();

  const [color, setColors] = useState([]);
  const [category, setCategory] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [specifications, setSpecifications] = useState([]);



  useEffect(() => {
    async function fetchAllData() {
      try {
        let token = "34|aZU2vxFzktHZcyyLWletpzbszwnNwa3Gh6xhEK960c5cc3eb";

        // Run All APIs Together
        const [
          catRes,
          colorRes,
          sizeRes,
          specRes,
          // volumeRes
        ] = await Promise.all([
          fetch("https://kalkideals.com/api/admin/categories", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch("https://kalkideals.com/api/admin/colors", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch("https://kalkideals.com/api/admin/sizes", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch("https://kalkideals.com/api/admin/specifications", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          // fetch("https://kalkideals.com/api/admin/volumes", {
          //   headers: { Authorization: `Bearer ${token}` }
          // })
        ]);

        // Convert all responses to JSON
        const [
          catJson,
          colorJson,
          sizeJson,
          specJson,
          // volumeJson
        ] = await Promise.all([
          catRes.json(),
          colorRes.json(),
          sizeRes.json(),
          specRes.json(),
          // volumeRes.json()
        ]);

        setCategory(catJson?.categories || []);
        setColors(colorJson?.colors || []);
        setSizes(sizeJson?.sizes || []);
        setSpecifications(specJson?.specifications || []);
        // setVolume(volumeJson?.volumes || []);

      } catch (error) {
        console.log("API error:", error);
      }
    }

    fetchAllData();
  }, []);


  const handleDone = () => {
    navigate("/dashboard");
  };

  return (
    <div className="add-category-container">
      <h2 className="page-title">Add category</h2>

      <div className="header-bar">
        <span className="title">Add Category</span>
        <button className="done-btn" onClick={handleDone}>Done</button>
      </div>

      {/* Add Category Section */}
      <div className="section">
        <h3>Add Category</h3>
        <div className="options">
          {category.map((cat, index) => (
            <button className="option" key={index}>{cat.cetegory}</button>
          ))}
        </div>
        <button className="add-btn">Add</button>
      </div>

      {/* Add Color Section */}
      <div className="section">
        <h3>Add Color</h3>
        <div className="options">
          {color.map((color, index) => {
            return (
              <button className="option" key={index}>{color.color}</button>
            )
          })}
        </div>
        <button className="add-btn">Add</button>
      </div>

      {/* Add Size Section */}
      <div className="section">
        <h3>Add Size</h3>
        <div className="options">
          {sizes.map((size, index) => {
            return(
              <button className="option" key={index}>{size.size}</button>
            )
          })}
        </div>
        <button className="add-btn">Add</button>
      </div>

      {/* Add Specification Section */}
      <div className="section">
        <h3>Add Specification</h3>
        <div className="options">
         {specifications.map((spec, i) => {
          return(
            <button className="option" key={i}>{spec.specification}</button>
          )
         })}
        </div>
        <button className="add-btn">Add</button>
      </div>

      {/* Add Volume Section */}
      <div className="section">
        <h3>Add Volume</h3>
        <div className="options">
          <button className="option">500 mm </button>
          <button className="option">250 mm</button>
          <button className="option">750 mm</button>
          <button className="option">1000 mm</button>
        </div>
        <button className="add-btn">Add</button>
      </div>
    </div>
  );
}
