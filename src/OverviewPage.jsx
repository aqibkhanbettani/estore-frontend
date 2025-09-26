import React from "react";

const cards = [
  { title: "Total Products", value: "1,240", color: "bg-primary text-white" },
  { title: "Total Users", value: "8,512", color: "bg-success text-white" },
  { title: "Total Orders", value: "4,230", color: "bg-warning text-dark" },
  { title: "Reviews", value: "3,420", color: "bg-danger text-white" },
  { title: "Pending Orders", value: "120", color: "bg-info text-dark" },
  { title: "Shipped Orders", value: "3,650", color: "bg-secondary text-white" },
  { title: "Delivered Orders", value: "2,980", color: "bg-dark text-white" },
];

function OverviewPage() {
  return (
    <div>
      <h2 className="mb-4">Overview</h2>
      <div className="row g-4">
        {cards.slice(0, 3).map((card) => (
          <div key={card.title} className="col-md-4">
            <div className={`card ${card.color} shadow`}>
              <div className="card-body">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text fs-4 fw-bold">{card.value}</p>
              </div>
            </div>
          </div>
        ))}

        {cards.slice(3, 6).map((card) => (
          <div key={card.title} className="col-md-4">
            <div className={`card ${card.color} shadow`}>
              <div className="card-body">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text fs-4 fw-bold">{card.value}</p>
              </div>
            </div>
          </div>
        ))}

        <div className="col-md-4">
          <div className={`card ${cards[6].color} shadow`}>
            <div className="card-body">
              <h5 className="card-title">{cards[6].title}</h5>
              <p className="card-text fs-4 fw-bold">{cards[6].value}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverviewPage;
