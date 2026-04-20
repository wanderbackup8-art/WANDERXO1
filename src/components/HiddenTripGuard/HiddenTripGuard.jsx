import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

/**
 * Wraps a hardcoded trip route.
 * If the trip's page path is in the backend hidden_trips table → redirect to /grouptrip.
 * Otherwise → render the trip page normally.
 *
 * Props:
 *   page     — the route path string, e.g. "/konichiwaa-japan-15th-may"
 *   children — the actual page component
 */
const HiddenTripGuard = ({ page, children }) => {
  const [status, setStatus] = useState("loading"); // "loading" | "visible" | "hidden"

  useEffect(() => {
    fetch(`${API_BASE_URL}/hidden-trips`)
      .then((r) => r.json())
      .then((body) => {
        if (body.success && body.pages.includes(page)) {
          setStatus("hidden");
        } else {
          setStatus("visible");
        }
      })
      .catch(() => {
        // On network error, default to showing the page
        setStatus("visible");
      });
  }, [page]);

  if (status === "loading") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f1f5f9",
          fontFamily: "Inter, system-ui, sans-serif",
          color: "#64748b",
          fontSize: "15px",
        }}
      >
        Loading…
      </div>
    );
  }

  if (status === "hidden") {
    return <Navigate to="/grouptrip" replace />;
  }

  return children;
};

export default HiddenTripGuard;
