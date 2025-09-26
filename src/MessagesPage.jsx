import React from "react";

function MessagesPage() {
  const messages = [
    { id: 1, from: "John Doe", subject: "Order not delivered", status: "Unread" },
    { id: 2, from: "Jane Smith", subject: "Payment issue", status: "Read" },
    { id: 3, from: "Alex Brown", subject: "Product inquiry", status: "Unread" },
  ];

  return (
    <>
      <h1 className="h3 fw-semibold mb-4">💬 Messages</h1>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <ul className="list-group list-group-flush">
            {messages.map((m) => (
              <li key={m.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{m.from}</strong> - {m.subject}
                </div>
                <span
                  className={`badge ${
                    m.status === "Unread" ? "bg-warning" : "bg-secondary"
                  }`}
                >
                  {m.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default MessagesPage;
