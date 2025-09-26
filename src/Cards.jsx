import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cartItems } = useContext(CartContext);
  const [selectedIds, setSelectedIds] = useState([]);

  // Toggle selection
  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Convert price string to number safely
  const parsePrice = (price) => {
    if (!price) return 0;
    // Remove any $ or other characters and convert to number
    const numeric = price.toString().replace(/[^0-9.]/g, "");
    return parseFloat(numeric) || 0;
  };

  // Total of selected cards
  const totalPrice = selectedIds.reduce((sum, id) => {
    const product = cartItems.find(item => item.id === id);
    return sum + (product ? parsePrice(product.price) : 0);
  }, 0);

  return (
    <div className="container" style={{ marginTop: "120px" }}>
      <h2 className="fw-bold mb-3 text-center">🎴 Your Cart</h2>
      <p className="text-muted text-center">
        Click cards to include them in the total price.
      </p>

      <div className="row g-4 mt-4">
        {cartItems.length === 0 ? (
          <p className="text-muted text-center">🛍️ No products added yet.</p>
        ) : (
          cartItems.map((product) => {
            const isSelected = selectedIds.includes(product.id);
            return (
              <div key={product.id} className="col-md-3 col-sm-6">
                <div
                  className={`card shadow-sm border-2 h-100 text-center ${
                    isSelected ? "border-success" : ""
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => toggleSelect(product.id)}
                >
                  <img
                    src={product.img}
                    className="card-img-top"
                    alt={product.title}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold">{product.title}</h6>
                    <p>Price: ${parsePrice(product.price)}</p>
                    {isSelected && (
                      <span className="badge bg-success">Selected</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {selectedIds.length > 0 && (
        <div className="mt-4 text-center">
          <h4>Total Price: ${totalPrice}</h4>
        </div>
      )}
    </div>
  );
}

export default Cart;
