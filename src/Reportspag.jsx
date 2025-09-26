import React from "react";

function ReportsPage() {
  const reports = [
    { id: 1, name: "Sales Report", date: "2023-09-01", status: "Completed" },
    { id: 2, name: "User Activity", date: "2023-09-05", status: "In Progress" },
    { id: 3, name: "Revenue Report", date: "2023-09-10", status: "Completed" },
  ];

  return (
    <>
      <h1 className="h3 fw-semibold mb-4">📄 Reports</h1>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>#ID</th>
                <th>Report</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.name}</td>
                  <td>{r.date}</td>
                  <td>
                    <span
                      className={`badge ${
                        r.status === "Completed" ? "bg-success" : "bg-warning"
                      }`}
                    >
                      {r.status}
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

export default ReportsPage;
