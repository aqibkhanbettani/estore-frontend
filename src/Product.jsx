import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import Praduct1 from "./assets/Praduct1.jpg";
import Praduct2 from "./assets/Praduct2.jpg";
import Praduct3 from "./assets/Praduct3.jpg";


function Product() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, title: "Wireless Headphones", img: Praduct1, price: "$120" },
    { id: 2, title: "Smart Watch", img: Praduct2, price: "$80" },
    { id: 3, title: "Sneakers", img: Praduct3, price: "$60" },
    { id: 4, title: "Bluetooth Speaker", img: Praduct1, price: "$90" },
    { id: 5, title: "Fitness Tracker", img: Praduct2, price: "$70" },
    { id: 6, title: "VR Headset", img: Praduct3, price: "$150" },
    { id: 7, title: "Gaming Mouse", img: Praduct1, price: "$50" },
  ];

  return (
    <div className="container" style={{ marginTop: "100px" }}>
      <h2 className="text-center mb-4">🛒 Products</h2>
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm text-center">
              <img
                src={p.img}
                alt={p.title}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">{p.price}</p>
                <button className="btn btn-primary" onClick={() => addToCart(p)}>
                  ➕ Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
