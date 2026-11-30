"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    orderDate: "",
    orderTime: "07:00 PM",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation - Assignment Requirement
    if (!form.name || !form.email || !form.phone || !form.orderDate || !form.address) {
      setMessage("Please fill all fields - Name, Email, Phone, Order Date and Address are required.");
      return;
    }

    // If Admin tries to login from here, send to Admin Panel
    if (form.name.trim() === "Laiba") {
      setMessage("You are Admin Laiba. Please go to Admin Panel.");
      setTimeout(() => {
        window.location.href = "/admin";
      }, 1000);
      return;
    }

    // Save Real Customer - Dynamic, Not Fixed
    const customerData = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      orderDate: form.orderDate,
      orderTime: form.orderTime,
      address: form.address,
      role: "customer",
    };

    localStorage.setItem("saffron_customer", JSON.stringify(customerData));
    localStorage.setItem("user", JSON.stringify(customerData));

    setMessage(`Welcome ${form.name}! Login Successful. Now you can order. Redirecting to Home Page...`);

    setTimeout(() => {
      window.location.href = "/";
    }, 1500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FFF8F0", fontFamily: "Arial, sans-serif" }}>
      {/* TOP BAR */}
      <header style={{ background: "#1A1A1A", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none", fontSize: 22, fontWeight: "bold" }}>
          🌶️ Saffron <span style={{ color: "#FF8C00" }}>House</span>
        </Link>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>← Back to Home</Link>
      </header>

      <div style={{ maxWidth: 520, margin: "30px auto", background: "white", padding: 30, borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", margin: 0 }}>Customer Login / Signup</h2>
        <p style={{ textAlign: "center", color: "#777", fontSize: 14 }}>
          Login to place your order. Your Name, Phone and Order Date will show to Admin Laiba.
          <br />Guest can only view menu, cannot order.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Full Name *</label>
          <input
            type="text"
            placeholder="Enter Your Full Name - e.g. Ayesha Khan"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}
          />

          <label style={{ fontWeight: "bold", fontSize: 14 }}>Email Address *</label>
          <input
            type="email"
            placeholder="Enter Your Email - e.g. ayesha@gmail.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}
          />

          <label style={{ fontWeight: "bold", fontSize: 14 }}>WhatsApp Number *</label>
          <input
            type="tel"
            placeholder="Enter WhatsApp Number - e.g. 0300-1234567"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ fontWeight: "bold", fontSize: 14 }}>Order Date *</label>
              <input
                type="date"
                value={form.orderDate}
                onChange={(e) => setForm({ ...form, orderDate: e.target.value })}
                style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd", width: "100%", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ fontWeight: "bold", fontSize: 14 }}>Order Time *</label>
              <select value={form.orderTime} onChange={(e) => setForm({ ...form, orderTime: e.target.value })} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd", width: "100%" }}>
                <option>12:00 PM</option>
                <option>01:00 PM</option>
                <option>02:00 PM</option>
                <option>03:00 PM</option>
                <option>04:00 PM</option>
                <option>05:00 PM</option>
                <option>06:00 PM</option>
                <option>07:00 PM</option>
                <option>08:00 PM</option>
                <option>09:00 PM</option>
                <option>10:00 PM</option>
              </select>
            </div>
          </div>

          <label style={{ fontWeight: "bold", fontSize: 14 }}>Delivery Address *</label>
          <input
            type="text"
            placeholder="Enter Your Full Address - e.g. Main Bazaar, Sargodha"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}
          />

          <button type="submit" style={{ background: "#FF8C00", color: "white", border: "none", padding: 14, borderRadius: 8, fontWeight: "bold", cursor: "pointer", fontSize: 16 }}>
            Login & Start Ordering →
          </button>
        </form>

        {message && (
          <p style={{ background: message.includes("Welcome") ? "#E8F5E9" : "#FFEBEE", color: message.includes("Welcome") ? "green" : "red", padding: 12, borderRadius: 8, textAlign: "center", marginTop: 15, fontSize: 14 }}>
            {message}
          </p>
        )}

        <div style={{ background: "#FFF3E0", padding: 12, borderRadius: 8, marginTop: 15, fontSize: 13, color: "#555", textAlign: "center" }}>
          <b>Role System:</b> Guest = Only View | Customer = Login + Order | Admin Laiba = <Link href="/admin" style={{ color: "#FF8C00" }}>Go to Admin Panel →</Link>
        </div>

        <p style={{ textAlign: "center", fontSize: 13, color: "#888", marginTop: 12 }}>
          Are you Admin? <Link href="/admin" style={{ color: "#FF8C00" }}>Login as Admin Laiba - Password: Laiba@2026</Link>
        </p>
      </div>
    </div>
  );
}
