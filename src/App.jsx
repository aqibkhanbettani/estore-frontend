import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Product from "./Product";


import Cards from "./Cards";
import Contact from "./Contact";
import { CartProvider } from "./CartContext";

import Admin from "./Admin";
import OverviewPage from "./OverviewPage";
import ProductsPage from "./ProductsPage";
import OrdersPage from "./OrdersPage";
import UsersPage from "./UsersPage";
import ReportsPage from "./Reportspag";
import SettingsPage from "./SettingsPage";
import AnalysePage from "./AnalysePage";
import MessagesPage from "./MessagesPage";
import SupportPage from "./SupportPage";

function App() {
  return (
    <div>
      <Navbar />
      <CartProvider>

   
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
    <Route path="/product" element={<Product />} />


        <Route path="/card" element={<Cards />} />
        <Route path="/contact" element={<Contact />} />
        

        {/* Admin Nested Routes */}
        <Route path="/admin" element={<Admin />}>
          <Route index element={<OverviewPage />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="analyse" element={<AnalysePage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>
      </Routes>
         </CartProvider>
    </div>
  );
}

export default App;
