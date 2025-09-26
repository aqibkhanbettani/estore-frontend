import React from "react";

function AnalysePage() {
  const data = [
    { metric: "Total Sales", value: "$120,000" },
    { metric: "Active Users", value: "5,320" },
    { metric: "Bounce Rate", value: "32%" },
  ];

  return (
    <>
      <h1 className="h3 fw-semibold mb-4">📊 Analyse</h1>
      <div className="row g-4">
        {data.map((d, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow-sm border-0 text-center">
              <div className="card-body">
                <h5 className="text-muted">{d.metric}</h5>
                <h2 className="fw-bold mt-2">{d.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default AnalysePage;
