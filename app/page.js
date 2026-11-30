"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const DEFAULT_MENU = [
  {
    id: 1,
    name: "Chicken Karahi",
    price: 800,
    category: "Desi Special",
    tag: "Best Seller",
    rating: "4.9",
    time: "20-25 min",
    desc: "Traditional slow-cooked chicken karahi with fresh tomatoes, green chillies, ginger and desi ghee. Served with naan.",
    img: "🍛",
  },
  {
    id: 2,
    name: "Chicken Biryani",
    price: 350,
    category: "Rice",
    tag: "Most Loved",
    rating: "4.8",
    time: "15-20 min",
    desc: "Fragrant basmati rice layered with spicy chicken, mint, fried onions and raita. Sargodha's favourite biryani.",
    img: "🍚",
  },
  {
    id: 3,
    name: "Zinger Burger",
    price: 450,
    category: "Fast Food",
    tag: "Spicy",
    rating: "4.7",
    time: "10-15 min",
    desc: "Crispy marinated chicken fillet, jalapeno mayo, fresh lettuce and cheese in a soft toasted bun.",
    img: "🍔",
  },
  {
    id: 4,
    name: "Beef Burger",
    price: 350,
    category: "Fast Food",
    tag: "Classic",
    rating: "4.6",
    time: "10-15 min",
    desc: "Juicy grilled beef patty with cheddar cheese, tomato, onion and our special house sauce.",
    img: "🥩",
  },
  {
    id: 5,
    name: "Chicken Tikka",
    price: 600,
    category: "BBQ",
    tag: "BBQ Special",
    rating: "4.9",
    time: "20-25 min",
    desc: "Charcoal grilled chicken tikka marinated overnight in yogurt, spices and lemon. Served with chutney.",
    img: "🍢",
  },
  {
    id: 6,
    name: "Seekh Kabab",
    price: 500,
    category: "BBQ",
    tag: "Chef's Choice",
    rating: "4.8",
    time: "20-25 min",
    desc: "Minced beef seekh kabab with green chillies, coriander and desi spices, grilled on open flame.",
    img: "🥓",
  },
];

export default function Home() {
  const [menuItems, setMenuItems] = useState(DEFAULT_MENU);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("saffron_customer") || "null");
    if (savedUser) setCurrentUser(savedUser);

    const savedMenu = JSON.parse(localStorage.getItem("saffron_menu") || "[]");
    if (savedMenu.length > 0) {
      const merged = savedMenu.map((m) => {
        const found = DEFAULT_MENU.find((d) => d.id === m.id);
        if (found) return found;
        return {
          id: m.id,
          name: m.name,
          price: m.price,
          category: m.category,
          tag: "New",
          rating: "4.5",
          time: "15-20 min",
          desc: m.desc || `Freshly added by Admin Laiba - ${m.name}. Made with fresh ingredients and served hot in Sargodha.`,
          img: "🍽️",
        };
      });
      setMenuItems(merged);
    }
  }, []);

  const addToCart = (item) => {
    const found = cart.find((c) => c.id === item.id);
    if (found) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const filteredMenu = filter === "All" ? menuItems : menuItems.filter((m) => m.category === filter);

  // ===== COMPLETE DYNAMIC PLACE ORDER - ALREADY COMBINED =====
  const handlePlaceOrder = () => {
    const savedUser = JSON.parse(localStorage.getItem("saffron_customer") || "null");
    if (!savedUser) {
      alert("Please Login to Place Order. Guest can only view menu.");
      window.location.href = "/login";
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty. Please add dishes first.");
      return;
    }
    const newOrder = {
      id: Date.now(),
      customerName: savedUser.name,
      email: savedUser.email,
      phone: savedUser.phone,
      orderDate: savedUser.orderDate,
      orderTime: savedUser.orderTime,
      address: savedUser.address,
      dish: cart.map((c) => `${c.name} - ${c.qty}x`).join(" + "),
      total: total,
      status: "Pending",
    };
    const oldOrders = JSON.parse(localStorage.getItem("saffron_orders") || "[]");
    localStorage.setItem("saffron_orders", JSON.stringify([...oldOrders, newOrder]));
    alert(`Thank you ${savedUser.name}! Your Order Placed Successfully. Admin Laiba will see your order. Order Date: ${savedUser.orderDate} at ${savedUser.orderTime}`);
    setCart([]);
    setShowCart(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("saffron_customer");
    localStorage.removeItem("user");
    setCurrentUser(null);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#FFF8F0", minHeight: "100vh" }}>
      <header style={{ background: "#1A1A1A", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100, flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontSize: 24, fontWeight: "bold" }}>🌶️ Saffron <span style={{ color: "#FF8C00" }}>House</span></div>
        <nav style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <Link href="#menu" style={{ color: "white", textDecoration: "none" }}>Menu</Link>
          <Link href="#about" style={{ color: "white", textDecoration: "none" }}>About</Link>
          <Link href="/admin" style={{ color: "#FFD700", textDecoration: "none", fontWeight: "bold" }}>Admin Panel</Link>
          {currentUser ? (
            <>
              <span style={{ background: "#E8F5E9", color: "green", padding: "6px 10px", borderRadius: 6, fontSize: 13, fontWeight: "bold" }}>Hi, {currentUser.name} 👋</span>
              <button onClick={handleLogout} style={{ background: "#FF8C00", color: "white", border: "none", padding: "8px 14px", borderRadius: 6, cursor: "pointer" }}>Logout</button>
            </>
          ) : (
            <Link href="/login" style={{ background: "#FF8C00", color: "white", padding: "8px 14px", borderRadius: 6, textDecoration: "none", fontWeight: "bold" }}>Login / Signup</Link>
          )}
          <button onClick={() => setShowCart(true)} style={{ background: "white", color: "black", border: "none", padding: "8px 14px", borderRadius: 6, cursor: "pointer", fontWeight: "bold" }}>🛒 Cart ({totalQty})</button>
        </nav>
      </header>

      <section style={{ textAlign: "center", padding: "60px 20px", background: "linear-gradient(135deg, #FFF3E0, #FFE0B2)" }}>
        <p style={{ color: "#FF8C00", fontWeight: "bold", letterSpacing: 2 }}>WELCOME TO SAFFRON HOUSE - SARGODHA</p>
        <h1 style={{ fontSize: 48, margin: "10px 0" }}>Taste The Magic Of <br /> Authentic Pakistani Flavours</h1>
        <p style={{ color: "#555", maxWidth: 600, margin: "0 auto" }}>From slow-cooked Karahi to smoky BBQ - Fresh, Hot and Delivered to your doorstep in Sargodha.</p>
        <div style={{ marginTop: 20 }}>
          <a href="#menu" style={{ background: "#FF8C00", color: "white", padding: "12px 24px", borderRadius: 8, textDecoration: "none", marginRight: 10, fontWeight: "bold" }}>View Full Menu</a>
          <a href="#about" style={{ background: "white", color: "black", padding: "12px 24px", borderRadius: 8, textDecoration: "none", border: "1px solid #ddd" }}>Our Story</a>
        </div>
        <p style={{ marginTop: 15, fontSize: 14, color: currentUser ? "green" : "red", fontWeight: "bold" }}>
          {currentUser
            ? `✅ Welcome ${currentUser.name}! You are Logged In as Customer - You can Order Now. Your Order Date: ${currentUser.orderDate || ""} at ${currentUser.orderTime || ""}`
            : "👁️ You are browsing as Guest - Please Login to Order"}
        </p>
      </section>

      <div id="menu" style={{ textAlign: "center", padding: "30px 20px 0" }}>
        <h2 style={{ fontSize: 32 }}>Our Famous Dishes</h2>
        <p style={{ color: "#777" }}>Handcrafted with love, served with pride.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 15, flexWrap: "wrap" }}>
          {["All", "Desi Special", "Rice", "Fast Food", "BBQ"].map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} style={{ padding: "8px 16px", borderRadius: 20, border: "1px solid #FF8C00", background: filter === cat ? "#FF8C00" : "white", color: filter === cat ? "white" : "#FF8C00", cursor: "pointer" }}>{cat}</button>
          ))}
        </div>
      </div>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20, padding: "30px", maxWidth: 1200, margin: "0 auto" }}>
        {filteredMenu.map((item) => (
          <div key={item.id} style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 40 }}>{item.img}</span>
              <span style={{ background: "#FFF3E0", color: "#FF8C00", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>{item.tag}</span>
            </div>
            <h3 style={{ margin: "12px 0 5px", fontSize: 22 }}>{item.name}</h3>
            <p style={{ fontSize: 13, color: "#888" }}>{item.category} • ⭐ {item.rating} • ⏱️ {item.time}</p>
            <p style={{ color: "#555", fontSize: 14, lineHeight: 1.5, minHeight: 60 }}>{item.desc}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <span style={{ fontSize: 20, fontWeight: "bold", color: "#E65100" }}>Rs. {item.price}</span>
              <button onClick={() => addToCart(item)} style={{ background: "#FF8C00", color: "white", border: "none", padding: "10px 18px", borderRadius: 8, cursor: "pointer", fontWeight: "bold" }}>Add to Order +</button>
            </div>
          </div>
        ))}
      </section>

      <section id="about" style={{ background: "white", padding: "40px 30px", maxWidth: 1000, margin: "20px auto", borderRadius: 12 }}>
        <h2>About Saffron House</h2>
        <p style={{ color: "#555", lineHeight: 1.7 }}>
          Saffron House is Sargodha&apos;s trusted family restaurant. We use fresh local ingredients, traditional recipes and desi ghee to bring you the real taste of Pakistan. Whether you are a Guest browsing our menu or a Logged-In Customer ordering for your family - we serve everyone with love.
        </p>
        <p><b>Location:</b> Main Bazaar, Sargodha, Punjab, Pakistan | <b>Phone:</b> 0300-1234567 | <b>Timing:</b> 12 PM - 12 AM</p>
      </section>

      {showCart && (
        <div style={{ position: "fixed", top: 0, right: 0, width: "100%", maxWidth: 400, height: "100%", background: "white", boxShadow: "-4px 0 20px rgba(0,0,0,0.2)", padding: 20, zIndex: 200, overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>Your Cart - Billing Details</h3>
            <button onClick={() => setShowCart(false)} style={{ border: "none", background: "none", fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>
          {currentUser && (
            <div style={{ background: "#E8F5E9", padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 14 }}>
              <b>Customer:</b> {currentUser.name}<br />
              <b>Phone:</b> {currentUser.phone}<br />
              <b>Email:</b> {currentUser.email}<br />
              <b>Order Date:</b> {currentUser.orderDate} at {currentUser.orderTime}<br />
              <b>Address:</b> {currentUser.address}
            </div>
          )}
          {!currentUser && (
            <div style={{ background: "#FFEBEE", padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 14, color: "red" }}>
              You are Guest. Please Login to place order. Your name and billing will show here after login.
            </div>
          )}
          {cart.length === 0 ? <p>Your cart is empty. Add dishes from menu.</p> : (
            <>
              {cart.map((c) => (
                <div key={c.id} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", padding: "10px 0" }}>
                  <div><b>{c.name}</b><br /><span style={{ fontSize: 13, color: "#888" }}>Rs. {c.price} x {c.qty}</span></div>
                  <div><b>Rs. {c.price * c.qty}</b><br /><button onClick={() => removeFromCart(c.id)} style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}>Remove</button></div>
                </div>
              ))}
              <h3 style={{ marginTop: 15 }}>Total: Rs. {total}</h3>
              <p style={{ fontSize: 13, color: "#777" }}>Delivery: Free in Sargodha City • Status after order: Pending</p>
              <button onClick={handlePlaceOrder} style={{ width: "100%", background: "#FF8C00", color: "white", border: "none", padding: "14px", borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}>
                {currentUser ? `Place Order as ${currentUser.name}` : "Login to Place Order"}
              </button>
              {!currentUser && <p style={{ color: "red", fontSize: 13, textAlign: "center" }}>Guest cannot order. Please Login first.</p>}
            </>
          )}
        </div>
      )}

      <footer style={{ background: "#1A1A1A", color: "white", padding: "40px 30px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
        <div><h3>🌶️ Saffron House</h3><p style={{ color: "#aaa", fontSize: 14 }}>Authentic Pakistani Flavours in the heart of Sargodha. Fresh, Hot & Delicious.</p></div>
        <div><h4>Quick Links</h4><p style={{ color: "#aaa", fontSize: 14 }}>Home<br />Menu<br />About Us<br />Order Now<br />Admin Panel</p></div>
        <div><h4>Contact Us</h4><p style={{ color: "#aaa", fontSize: 14 }}>Main Bazaar, Sargodha, Punjab<br />0300-1234567<br />saffronhouse@gmail.com</p></div>
        <div><h4>Opening Hours</h4><p style={{ color: "#aaa", fontSize: 14 }}>Monday - Sunday<br />12:00 PM - 12:00 AM<br />Dine-In • Takeaway • Delivery</p></div>
      </footer>
      <div style={{ background: "#000", color: "#888", textAlign: "center", padding: "12px", fontSize: 13 }}>© 2026 Saffron House - Sargodha. All Rights Reserved. Guest | Customer | Admin - Dynamic System</div>
    </div>
  );
}
