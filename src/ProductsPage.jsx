// src/ProductsPage.jsx
import React from "react";

function ProductsPage() {
  const products = [
    { id: 1, name: "iPhone 14", price: "$999", stock: 12 },
    { id: 2, name: "MacBook Pro", price: "$2,199", stock: 5 },
    { id: 3, name: "AirPods Pro", price: "$249", stock: 30 },
  ];

  return (
    <>
      <h1 className="h3 fw-semibold mb-4">📦 Products</h1>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>#ID</th>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ProductsPage;
