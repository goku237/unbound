"use client";

import React from "react";

export default function AnalyticsCard({ totalRecordings = 0, avgUploadTime = 0, successRate = 0 }) {
  return (
    <div className="analytics-card" style={{
      background: "#23243a",
      color: "#e0e7ff",
      borderRadius: "16px",
      boxShadow: "0 2px 12px #0006",
      padding: "24px 20px",
      minWidth: "220px",
      margin: "0 auto 24px auto",
      border: "1.5px solid #373a56",
      textAlign: "left"
    }}>
      <h3 style={{ color: "#a78bfa", fontWeight: 700, fontSize: "1.1rem", marginBottom: "12px" }}>
        📊 Analytics
      </h3>
      <div style={{ marginBottom: "8px" }}>
        <span style={{ fontWeight: 600 }}>Total Recordings:</span>
        <span style={{ float: "right" }}>{totalRecordings}</span>
      </div>
      <div style={{ marginBottom: "8px" }}>
        <span style={{ fontWeight: 600 }}>Avg Upload Time:</span>
        <span style={{ float: "right" }}>{avgUploadTime} s</span>
      </div>
      <div>
        <span style={{ fontWeight: 600 }}>Success Rate:</span>
        <span style={{ float: "right" }}>{successRate}%</span>
      </div>
    </div>
  );
}
