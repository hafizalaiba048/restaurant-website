"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPanel() {
  // ===== ADMIN LOGIN STATE =====
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [loginError, setLoginError] = useState("");

  // ===== DYNAMIC DATA - NO FIXED NAMES =====
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [newDish, setNewDish] = useState({ name: "", price: "", category: "Desi Special", desc: "" });

  // ===== LOAD REAL DATA FROM BROWSER =====
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("saffron_orders") || "[]");
    setOrders(savedOrders);

    const savedMenu = JSON.parse(localStorage.getItem("saffron_menu") || "[]");
    if (savedMenu.length > 0) {
      setMenu(savedMenu);
    } else {
      const defaultMenu = [
        { id: 1, name: "Chicken Karahi", price: 800, category: "Desi Special", desc: "Traditional slow-cooked karahi with desi ghee" },
        { id: 2, name: "Chicken Biryani", price: 350, category: "Rice", desc: "Fragrant basmati rice with spicy chicken and raita" },
        { id: 3, name: "Zinger Burger", price: 450, category: "Fast Food", desc: "Crispy chicken fillet with jalapeno mayo" },
        { id: 4, name: "Beef Burger", price: 350, category: "Fast Food", desc: "Juicy grilled beef patty with cheese" },
        { id: 5, name: "Chicken Tikka", price: 600, category: "BBQ", desc: "Charcoal grilled tikka marinated in yogurt" },
        { id: 6, name: "Seekh Kabab", price: 500, category: "BBQ", desc: "Minced beef kabab grilled on open flame" },
      ];
      setMenu(defaultMenu);
      localStorage.setItem("saffron_menu", JSON.stringify(defaultMenu));
    }

    const savedAdmin = JSON.parse(localStorage.getItem("saffron_admin") || "null");
    if (savedAdmin && savedAdmin.name === "Laiba" && savedAdmin.role === "admin") {
      setIsAdminLoggedIn(true);
    }
  }, []);

  // ===== ADMIN LOGIN - ONLY LAIBA CAN LOGIN =====
  // Assignment Requirement: Role Based Access - Admin Only
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminName.trim() === "Laiba" && adminPass === "Laiba@2026") {
      setIsAdminLoggedIn(true);
      localStorage.setItem("saffron_admin", JSON.stringify({ name: "Laiba", role: "admin" }));
      setLoginError("");
    } else {
      setLoginError("Access Denied! Only Admin Laiba can login to Admin Panel. Customers please go to Customer Login.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("saffron_admin");
    setIsAdminLoggedIn(false);
    setAdminName("");
    setAdminPass("");
  };

  // ===== ORDER STATUS UPDATE =====
  const updateStatus = (id, newStatus) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o));
    setOrders(updated);
    localStorage.setItem("saffron_orders", JSON.stringify(updated));
  };

  // ===== DELETE ORDER =====
  const deleteOrder = (id) => {
    if (confirm("Are you sure you want to delete this order?")) {
      const updated = orders.filter((o) => o.id !== id);
      setOrders(updated);
      localStorage.setItem("saffron_orders", JSON.stringify(updated));
    }
  };

  // ===== ADD NEW DISH =====
  const addDish = (e) => {
    e.preventDefault();
    if (!newDish.name || !newDish.price) {
      alert("Please fill Dish Name and Price");
      return;
    }
    const updated = [...menu, { id: Date.now(), name: newDish.name, price: Number(newDish.price), category: newDish.category, desc: newDish.desc || "New dish added by Admin Laiba" }];
    setMenu(updated);
    localStorage.setItem("saffron_menu", JSON.stringify(updated));
    setNewDish({ name: "", price: "", category: "Desi Special", desc: "" });
    alert("New Dish Added Successfully! It will now show on Home Page.");
  };

  // ===== DELETE DISH =====
  const deleteDish = (id) => {
    if (confirm("Are you sure you want to delete this dish from menu?")) {
      const updated = menu.filter((m) => m.id !== id);
      setMenu(updated);
      localStorage.setItem("saffron_menu", JSON.stringify(updated));
    }
  };

  // ===== SEARCH + FILTER LOGIC =====
  const filteredOrders = orders.filter((o) => {
    const matchSearch = o.customerName?.toLowerCase().includes(search.toLowerCase()) || o.phone?.includes(search) || o.dish?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // ===== IF ADMIN NOT LOGGED IN - SHOW ADMIN LOGIN FORM ONLY =====
  if (!isAdminLoggedIn) {
    return (
      <div style={{ minHeight: "100vh", background: "#FFF8F0", fontFamily: "Arial, sans-serif" }}>
        <header style={{ background: "#1A1A1A", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none", fontSize: 22, fontWeight: "bold" }}>🌶️ Saffron <span style={{ color: "#FF8C00" }}>House</span></Link>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>← Back to Home</Link>
        </header>
        <div style={{ maxWidth: 440, margin: "50px auto", background: "white", padding: 30, borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
          <h2 style={{ textAlign: "center", margin: 0 }}>Admin Login Only 🔐</h2>
          <p style={{ textAlign: "center", color: "#777", fontSize: 14 }}>This panel is only for Admin. Guest and Customer cannot access it.</p>
          <div style={{ background: "#FFF3E0", padding: 12, borderRadius: 8, fontSize: 13, color: "#555" }}>
            <b>Role System:</b><br />Guest = Only View Menu<br />Customer = Login + Order With Own Name<br />Admin = Manage All Orders & Menu
          </div>
          <form onSubmit={handleAdminLogin} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
            <label style={{ fontWeight: "bold", fontSize: 14 }}>Admin Name</label>
            <input type="text" placeholder="Enter Admin Name" value={adminName} onChange={(e) => setAdminName(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
            <label style={{ fontWeight: "bold", fontSize: 14 }}>Admin Password</label>
            <input type="password" placeholder="Enter Admin Password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
            <button type="submit" style={{ background: "#1A1A1A", color: "white", border: "none", padding: 14, borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}>Login as Admin</button>
          </form>
          {loginError && <p style={{ background: "#FFEBEE", color: "red", padding: 10, borderRadius: 8, textAlign: "center", marginTop: 12, fontSize: 14 }}>{loginError}</p>}
          <p style={{ textAlign: "center", fontSize: 13, color: "#888", marginTop: 15 }}>For Demo: Name = Laiba | Password = Laiba123</p>
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <Link href="/login" style={{ color: "#FF8C00", fontSize: 14 }}>Are you Customer? Go to Customer Login →</Link>
          </div>
        </div>
      </div>
    );
  }

  // ===== DASHBOARD CALCULATION - DYNAMIC FROM REAL ORDERS =====
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const totalCustomers = new Set(orders.map((o) => o.email)).size;
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;

  // ===== IF ADMIN LOGGED IN - SHOW FULL ADMIN PANEL =====
  return (
    <div style={{ minHeight: "100vh", background: "#FFF8F0", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#1A1A1A", color: "white", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontSize: 22, fontWeight: "bold" }}>🌶️ Saffron <span style={{ color: "#FF8C00" }}>House</span> <span style={{ fontSize: 13, background: "#FF8C00", padding: "3px 8px", borderRadius: 5 }}>ADMIN PANEL</span></div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ background: "#E8F5E9", color: "green", padding: "6px 10px", borderRadius: 6, fontSize: 13, fontWeight: "bold" }}>Welcome, Laiba 👋 - Admin</span>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>View Website</Link>
          <button onClick={handleLogout} style={{ background: "#FF8C00", color: "white", border: "none", padding: "8px 14px", borderRadius: 6, cursor: "pointer" }}>Logout</button>
        </div>
      </header>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "25px 20px" }}>
        <h1 style={{ margin: 0 }}>Welcome, Laiba 👋</h1>
        <p style={{ color: "#777" }}>Manage Orders, Customers, Menu & Revenue of Saffron House - Sargodha. All data is live and dynamic.</p>

        {/* ===== DASHBOARD CARDS - DYNAMIC ===== */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 15, margin: "20px 0" }}>
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <p style={{ color: "#888", margin: 0 }}>Total Orders</p>
            <h2 style={{ margin: "5px 0" }}>{orders.length}</h2>
            <p style={{ fontSize: 13, color: "#888", margin: 0 }}>{pendingCount} Pending • {deliveredCount} Delivered</p>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <p style={{ color: "#888", margin: 0 }}>Total Revenue</p>
            <h2 style={{ margin: "5px 0" }}>Rs. {totalRevenue}</h2>
            <p style={{ fontSize: 13, color: "green", margin: 0 }}>From Real Customer Billing</p>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <p style={{ color: "#888", margin: 0 }}>Total Customers</p>
            <h2 style={{ margin: "5px 0" }}>{totalCustomers}</h2>
            <p style={{ fontSize: 13, color: "#888", margin: 0 }}>Who Logged In & Ordered</p>
          </div>
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <p style={{ color: "#888", margin: 0 }}>Total Dishes</p>
            <h2 style={{ margin: "5px 0" }}>{menu.length}</h2>
            <p style={{ fontSize: 13, color: "#888", margin: 0 }}>Live Menu Items</p>
          </div>
        </div>

        {/* ===== SEARCH + FILTER ===== */}
        <div style={{ background: "white", padding: 15, borderRadius: 12, display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 15 }}>
          <input type="text" placeholder="🔍 Search by Customer Name, Phone or Dish..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: 220, padding: 11, borderRadius: 8, border: "1px solid #ddd" }} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: 11, borderRadius: 8, border: "1px solid #ddd" }}>
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Preparing">Preparing</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        {/* ===== ORDERS TABLE - DYNAMIC ===== */}
        <div style={{ background: "white", padding: 20, borderRadius: 12, marginBottom: 20 }}>
          <h2 style={{ margin: 0 }}>📋 Live Orders - Real Customers</h2>
          <p style={{ color: "#777", fontSize: 14 }}>Here Admin can see who ordered, on which date, and update order status. No fixed names.</p>
          {filteredOrders.length === 0 ? (
            <div style={{ background: "#FFF3E0", padding: 20, borderRadius: 8, textAlign: "center", marginTop: 12 }}>
              <p><b>No Orders Found.</b></p>
              <p style={{ fontSize: 14, color: "#777" }}>When any customer will login and place an order, his real Name, Phone, Date, Time and Dish will show here automatically.</p>
              <p style={{ fontSize: 13, color: "#999" }}>Try: Login as Customer → Add Dish to Cart → Place Order → Come back to Admin Panel</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14, minWidth: 750 }}>
                <thead>
                  <tr style={{ background: "#FFF3E0", textAlign: "left" }}>
                    <th style={{ padding: 10 }}>Customer</th>
                    <th style={{ padding: 10 }}>Phone / Email</th>
                    <th style={{ padding: 10 }}>Order Date & Time</th>
                    <th style={{ padding: 10 }}>Dish & Billing</th>
                    <th style={{ padding: 10 }}>Status</th>
                    <th style={{ padding: 10 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((o) => (
                    <tr key={o.id} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: 10 }}><b>{o.customerName}</b><br /><span style={{ fontSize: 12, color: "#888" }}>{o.address}</span></td>
                      <td style={{ padding: 10 }}>{o.phone}<br /><span style={{ fontSize: 12, color: "#888" }}>{o.email}</span></td>
                      <td style={{ padding: 10 }}>{o.orderDate}<br /><b>{o.orderTime}</b></td>
                      <td style={{ padding: 10 }}>{o.dish}<br /><b>Rs. {o.total}</b></td>
                      <td style={{ padding: 10 }}><span style={{ background: o.status === "Delivered" ? "#E8F5E9" : o.status === "Preparing" ? "#E3F2FD" : "#FFF3E0", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>{o.status}</span></td>
                      <td style={{ padding: 10 }}>
                        <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid #ddd", marginBottom: 5 }}>
                          <option>Pending</option>
                          <option>Preparing</option>
                          <option>Delivered</option>
                        </select><br />
                        <button onClick={() => deleteOrder(o.id)} style={{ color: "red", background: "none", border: "none", cursor: "pointer", fontSize: 12 }}>Delete Order</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {/* ===== ADD NEW DISH ===== */}
          <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
            <h2 style={{ margin: 0 }}>➕ Add New Dish</h2>
            <p style={{ color: "#777", fontSize: 14 }}>Admin Laiba can add new dish. It will show on Home Page for all Guests & Customers.</p>
            <form onSubmit={addDish} style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
              <input type="text" placeholder="Dish Name - e.g. Chicken Handi" value={newDish.name} onChange={(e) => setNewDish({ ...newDish, name: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #ddd" }} />
              <input type="number" placeholder="Price - e.g. 900" value={newDish.price} onChange={(e) => setNewDish({ ...newDish, price: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #ddd" }} />
              <select value={newDish.category} onChange={(e) => setNewDish({ ...newDish, category: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #ddd" }}>
                <option>Desi Special</option>
                <option>Rice</option>
                <option>Fast Food</option>
                <option>BBQ</option>
              </select>
              <input type="text" placeholder="Description - e.g. Spicy & Fresh" value={newDish.desc} onChange={(e) => setNewDish({ ...newDish, desc: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #ddd" }} />
              <button type="submit" style={{ background: "#FF8C00", color: "white", border: "none", padding: 12, borderRadius: 8, fontWeight: "bold", cursor: "pointer" }}>Add Dish to Menu</button>
            </form>
          </div>

          {/* ===== MANAGE MENU ===== */}
          <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
            <h2 style={{ margin: 0 }}>🍽️ Manage Menu - Live</h2>
            <p style={{ color: "#777", fontSize: 14 }}>Admin can delete any dish from menu.</p>
            <div style={{ marginTop: 10 }}>
              {menu.map((m) => (
                <div key={m.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", padding: "10px 0" }}>
                  <div><b>{m.name}</b><br /><span style={{ fontSize: 12, color: "#888" }}>{m.category} • Rs. {m.price}</span><br /><span style={{ fontSize: 12, color: "#999" }}>{m.desc}</span></div>
                  <button onClick={() => deleteDish(m.id)} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "7px 12px", borderRadius: 6, cursor: "pointer", fontWeight: "bold" }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: "#1A1A1A", color: "white", padding: 20, borderRadius: 12, marginTop: 20, textAlign: "center", fontSize: 14 }}>
          <b>Role System:</b> Guest = Only View Menu | Customer = Login + Order With Own Name | Admin Laiba = Manage All Orders & Menu | Billing = Dynamic, Not Fixed
        </div>
      </div>
    </div>
  );
}
