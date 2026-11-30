"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    orderDate: "",
    orderTime: "12:00 PM",
    address: "",
  });
  const [message, setMessage] = useState("");

  const update = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      setMessage("Please fill Name, Email and WhatsApp Number");
      return;
    }
    if (!form.orderDate) {
      setMessage("Please select Order Date");
      return;
    }

    // Save Customer Data - In Real Project this goes to Better Auth + NeonDB
    const customerData = {
      ...form,
      role: "customer",
      restaurant: "Saffron House",
    };
    localStorage.setItem("saffron_customer", JSON.stringify(customerData));
    localStorage.setItem("user", JSON.stringify(customerData));

    setMessage(
      isSignup
        ? `Signup Successful! Welcome ${form.name}. Your Order Date is ${form.orderDate} at ${form.orderTime}.`
        : `Login Successful! Welcome back ${form.name}.`
    );

    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FFF8F0", fontFamily: "Arial, sans-serif" }}>
      {/* Top Bar - Name Same Saffron House */}
      <header style={{ background: "#1A1A1A", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none", fontSize: 22, fontWeight: "bold" }}>
          🌶️ Saffron <span style={{ color: "#FF8C00" }}>House</span>
        </Link>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>← Back to Home</Link>
      </header>

      <div style={{ maxWidth: 520, margin: "30px auto", background: "white", padding: 28, borderRadius: 14, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", marginBottom: 5 }}>{isSignup ? "Create Account - Saffron House" : "Login - Saffron House"}</h2>
        <p style={{ textAlign: "center", color: "#777", fontSize: 14 }}>
          {isSignup
            ? "Signup once. Next time only Login to order again."
            : "Login to order again without signup."}
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>

          {/* 1. NAME */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Full Name *</label>
          <input type="text" placeholder="e.g. Laiba Hafeez" value={form.name} onChange={(e) => update("name", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          {/* 2. EMAIL */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Email ID *</label>
          <input type="email" placeholder="e.g. laiba@gmail.com" value={form.email} onChange={(e) => update("email", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          {/* 3. WHATSAPP / PHONE */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>WhatsApp / Phone Number *</label>
          <input type="tel" placeholder="e.g. 0300-1234567" value={form.phone} onChange={(e) => update("phone", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          {/* 4. PASSWORD */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Password *</label>
          <input type="password" placeholder="Choose Password" value={form.password} onChange={(e) => update("password", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          {/* 5. ORDER DATE */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Order Date - Kis Date Ko Order Karna Hai? *</label>
          <input type="date" value={form.orderDate} onChange={(e) => update("orderDate", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          {/* 6. ORDER TIME */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Order Time</label>
          <select value={form.orderTime} onChange={(e) => update("orderTime", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}>
            <option>12:00 PM</option>
            <option>01:00 PM</option>
            <option>02:00 PM</option>
            <option>06:00 PM</option>
            <option>07:00 PM</option>
            <option>08:00 PM</option>
            <option>09:00 PM</option>
          </select>

          {/* 7. ADDRESS */}
          <label style={{ fontWeight: "bold", fontSize: 14 }}>Delivery Address - Sargodha</label>
          <input type="text" placeholder="e.g. Main Bazaar, Sargodha" value={form.address} onChange={(e) => update("address", e.target.value)}
            style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />

          <button type="submit" style={{ background: "#FF8C00", color: "white", border: "none", padding: 14, borderRadius: 8, fontWeight: "bold", cursor: "pointer", marginTop: 5 }}>
            {isSignup ? "Signup & Save My Details" : "Login & Continue to Order"}
          </button>
        </form>

        {message && <p style={{ background: "#E8F5E9", color: "green", padding: 12, borderRadius: 8, textAlign: "center", marginTop: 15 }}>{message}</p>}

        <div style={{ textAlign: "center", marginTop: 18 }}>
          <p style={{ fontSize: 14 }}>
            {isSignup ? "Already have account? " : "New Customer? "}
            <button onClick={() => setIsSignup(!isSignup)} style={{ color: "#FF8C00", border: "none", background: "none", fontWeight: "bold", cursor: "pointer" }}>
              {isSignup ? "Login Here" : "Signup Here"}
            </button>
          </p>
          <p style={{ fontSize: 13, color: "#888" }}>
            Guest = Sirf Menu dekh sakta hai<br />
            Customer = Login karke Order kar sakta hai<br />
            Admin = Sab kuch manage karega
          </p>
        </div>
      </div>

      <div style={{ textAlign: "center", padding: 15, color: "#888", fontSize: 13 }}>
        © 2026 Saffron House - Sargodha | Name Same Hai, Change Nahi Hua
      </div>
    </div>
  );
}
