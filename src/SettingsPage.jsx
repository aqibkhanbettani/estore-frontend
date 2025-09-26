import React from "react";

function SettingsPage() {
  return (
    <>
      <h1 className="h3 fw-semibold mb-4">⚙️ Settings</h1>
      <div className="card shadow-sm border-0 p-4">
        <form>
          <div className="mb-3">
            <label className="form-label">Site Name</label>
            <input type="text" className="form-control" placeholder="Enter site name" />
          </div>
          <div className="mb-3">
            <label className="form-label">Admin Email</label>
            <input type="email" className="form-control" placeholder="admin@example.com" />
          </div>
          <button className="btn btn-primary">Save Settings</button>
        </form>
      </div>
    </>
  );
}

export default SettingsPage;
