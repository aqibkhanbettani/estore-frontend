import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const menuItems = [
  { name: "Overview", path: "overview" },
  { name: "Products", path: "products" },
  { name: "Orders", path: "orders" },
  { name: "Users", path: "users" },
  { name: "Reports", path: "reports" },
  { name: "Settings", path: "settings" },
  { name: "Analyse", path: "analyse" },
  { name: "Messages", path: "messages" },
  { name: "Support", path: "support" },
];

function Admin() {
  return (
    <div className="d-flex vh-100 bg-light">
      {/* Sidebar */}
      <aside className="bg-white border-end shadow-sm p-3" style={{ width: "250px" }}>
        <h2 className="h4 fw-bold text-center mb-4" style={{ marginTop: "80px" }}>
          Admin Dashboard
        </h2>
        <div className="d-flex flex-column gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `nav-link p-3 rounded ${isActive ? "bg-primary text-white" : "text-dark"}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4 overflow-auto" style={{ marginTop: "60px" }}>
        <Outlet /> {/* Renders the selected page */}
      </main>
    </div>
  );
}

export default Admin;
