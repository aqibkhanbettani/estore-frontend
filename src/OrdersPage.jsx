// src/OrdersPage.jsx
import React from "react";

function OrdersPage() {
  const orders = [
    { id: 101, user: "John Doe", total: "$199", status: "Pending" },
    { id: 102, user: "Jane Smith", total: "$2,499", status: "Shipped" },
    { id: 103, user: "Alex Brown", total: "$999", status: "Delivered" },
  ];

  return (
    <>
      <h1 className="h3 fw-semibold mb-4">🛒 Orders</h1>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.user}</td>
                  <td>{o.total}</td>
                  <td>
                    <span
                      className={`badge ${
                        o.status === "Delivered"
                          ? "bg-success"
                          : o.status === "Shipped"
                          ? "bg-info"
                          : "bg-warning"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default OrdersPage;
