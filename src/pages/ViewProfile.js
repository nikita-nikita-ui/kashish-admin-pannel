import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../api/BaseUrl";
import axios from "axios";
import Defaulting from '../img/admin_profile.webp'

export default function ViewProfile() {
    const [profile, setProfile] = useState(null);
    const [editMode, setEditMode] = useState(false);

    const [editData, setEditData] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "",
        city: "",
        state: "",
        address: "",
    });

    const fileInputRef = useRef();
    const navigate = useNavigate();
    const token = localStorage.getItem("authToken");

    // Fetch profile on load
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch(`${BASE_URL}/api/admin/profile`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await res.json();
                const user = data.admin || data;

                setProfile(user);
                setEditData({
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    gender: user.gender,
                    state: user.state,
                    city: user.city,
                    address: user.address,
                });
            } catch (err) {
                console.error("Error fetching profile:", err);
            }
        };

        fetchProfile();
    }, []);

    // Save Updated Data
    const handleSave = async () => {
        try {
            const res = await axios.post(
                `${BASE_URL}/api/admin/profile-update`,
                editData,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Profile updated successfully!");
            setProfile({ ...profile, image: res.data.image });

            setEditMode(false);
        } catch (err) {
            alert("Update failed");
            console.error(err);
        }
    };

    // Upload new image
    const handleImageUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        try {
            const res = await axios.post(
                `${BASE_URL}/api/admin/profile-update-image`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert("Profile picture updated!");

            setProfile({ ...profile, image: res.data.image });
        } catch (error) {
            console.error("Image update error", error);
            alert("Failed to update image");
        }
    };

    if (!profile)
        return <h2 style={{ textAlign: "center", marginTop: "100px" }}>Loading...</h2>;

    console.log("Default Image:", Defaulting);


    return (
        <div
            style={{
                padding: "40px",
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            {/* Home Button */}
            <button
                onClick={() => navigate("/dashboard")}
                style={{
                    alignSelf: "flex-start",
                    padding: "8px 16px",
                    background: "#2563eb",
                    color: "white",
                    fontSize: "15px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    marginBottom: "25px",
                }}
            >
                🏠 Home
            </button>

            <div
                style={{
                    width: "450px",
                    background: "white",
                    borderRadius: "12px",
                    padding: "30px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    textAlign: "center",
                }}
            >
                <h2 style={{ marginBottom: "20px", fontWeight: "bold" }}>My Profile</h2>

                {/* Profile Image */}
                <div style={{ position: "relative", display: "inline-block" }}>
                    <img
                        src={
                            profile.image && profile.image.trim() !== ""
                                ? `https://kalkideals.com/uploads/admin/${profile.image}`
                                : Defaulting
                        }
                        alt="Profile"
                        style={{
                            width: "140px",
                            height: "140px",
                            borderRadius: "50%",
                            objectFit: "cover",
                            border: "3px solid #e5e7eb",
                        }}
                    />


                    {/* Edit image icon */}
                    {editMode && (
                        <>
                            <span
                                onClick={() => fileInputRef.current.click()}
                                style={{
                                    position: "absolute",
                                    bottom: "8px",
                                    right: "10px",
                                    background: "#2563eb",
                                    color: "white",
                                    padding: "8px",
                                    borderRadius: "50%",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                }}
                            >
                                ✎
                            </span>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                accept="image/*"
                                style={{ display: "none" }}
                            />
                        </>
                    )}
                </div>

                {/* DETAILS SECTION */}
                <div style={{ textAlign: "left", marginTop: "20px" }}>
                    {renderField("Name", "name", editMode, editData, setEditData)}
                    {renderField("Email", "email", editMode, editData, setEditData)}
                    {renderField("Phone", "phone", editMode, editData, setEditData)}
                    {renderField("Gender", "gender", editMode, editData, setEditData)}
                    {renderField("City", "city", editMode, editData, setEditData)}
                    {renderField("State", "state", editMode, editData, setEditData)}
                    {renderField("Address", "address", editMode, editData, setEditData)}
                </div>

                {/* BUTTONS */}
                {!editMode ? (
                    <>
                        <button onClick={() => setEditMode(true)} style={buttonPrimary}>
                            Edit Profile
                        </button>

                        <button
                            onClick={() => navigate("/change-password")}
                            style={buttonSecondary}
                        >
                            Change Password
                        </button>
                    </>
                ) : (
                    <div style={{ marginTop: "20px" }}>
                        <button onClick={handleSave} style={buttonPrimary}>
                            Save Changes
                        </button>

                        <button onClick={() => setEditMode(false)} style={buttonCancel}>
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function renderField(label, key, editMode, data, setData) {
    return (
        <p style={{ marginBottom: "12px" }}>
            <strong>{label}:</strong> <br />
            {editMode ? (
                <input
                    value={data[key] || ""}
                    onChange={(e) => setData({ ...data, [key]: e.target.value })}
                    style={inputStyle}
                />
            ) : (
                data[key] || "N/A"
            )}
        </p>
    );
}

const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    marginTop: "5px",
};

const buttonPrimary = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "20px",
};

const buttonSecondary = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#10b981",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "12px",
};

const buttonCancel = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#9ca3af",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "10px",
};
