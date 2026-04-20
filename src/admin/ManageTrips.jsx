import React, { useState, useEffect } from "react";
import { fetchDestinations } from "../services/destinationService";
import { API_BASE_URL } from "../config/api";
import { Edit, Trash2, RefreshCw, RotateCcw, Link2Off, MapPin, Lock } from "lucide-react";
import styles from "./AdminDashboard.module.css";

// ── Hardcoded trips mirrored from GroupTrip.jsx ─────────────────────────────
const HARDCODED_TRIPS = [
  { location: "Japan",                     date: "15th May–24th May, 2026",       code: "NRT", page: "/konichiwaa-japan-15th-may" },
  { location: "Greek Summer",              date: "19th June–25th June, 2026",     code: "ATH", page: "/greek-summer-19th-25th-june" },
  { location: "Albania with Jasmine",      date: "1st June–8th June 2026",        code: "TIA", page: "/albania-with-jasmine" },
  { location: "Amalfi Coast with Amreen",  date: "1st May–7th May 2026",          code: "NAP", page: "/Amalfi-Coast-with-Amreen" },
  { location: "Thailand Lantern Festival", date: "23rd–29th November, 2026",      code: "CNX", page: "/thailand-lantern-festival" },
];

const SECTION_PASSWORD = "654321";

const ManageTrips = ({ onEdit }) => {
    // ── Dynamic trips ──────────────────────────────────────────────────────────
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadTrips(); }, []);

    const loadTrips = async () => {
        try {
            setLoading(true);
            const data = await fetchDestinations();
            setTrips(data);
        } catch (err) {
            console.error("Failed to load all trips", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this trip?")) return;
        try {
            const res = await fetch(`${API_BASE_URL}/destinations/${id}`, { method: "DELETE" });
            if (res.ok) {
                setTrips(trips.filter(t => t.id !== id));
                alert("✅ Trip deleted successfully");
            } else {
                alert("❌ Delete failed");
            }
        } catch (err) {
            console.error(err);
            alert("❌ Something went wrong");
        }
    };

    const handleToggleStatus = async (trip) => {
        const newStatus = trip.status === "published" ? "draft" : "published";
        setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, status: newStatus } : t));
        try {
            const res = await fetch(`${API_BASE_URL}/destinations/${trip.id}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Status update failed");
            }
        } catch (err) {
            console.error(err);
            setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, status: trip.status } : t));
            alert("❌ Failed to update trip status");
        }
    };

    // ── Hardcoded trips — password gate ────────────────────────────────────────
    const [sectionUnlocked, setSectionUnlocked] = useState(false);
    const [pwInput, setPwInput] = useState("");
    const [pwError, setPwError] = useState(false);
    const [showPw, setShowPw] = useState(false);

    const handleUnlock = () => {
        if (pwInput === SECTION_PASSWORD) {
            setSectionUnlocked(true);
            setPwError(false);
        } else {
            setPwError(true);
            setPwInput("");
        }
    };

    // ── Hardcoded trips — backend state ────────────────────────────────────────
    const [hiddenPages, setHiddenPages] = useState([]);
    const [hardcodedLoading, setHardcodedLoading] = useState(false);
    const [hardcodedError, setHardcodedError] = useState("");

    // Fetch current hidden pages when section is first unlocked
    useEffect(() => {
        if (!sectionUnlocked) return;
        fetchHiddenPages();
    }, [sectionUnlocked]);

    const fetchHiddenPages = async () => {
        try {
            setHardcodedLoading(true);
            const res = await fetch(`${API_BASE_URL}/hidden-trips`);
            const body = await res.json();
            if (body.success) setHiddenPages(body.pages);
        } catch {
            setHardcodedError("Could not load hidden trips status.");
        } finally {
            setHardcodedLoading(false);
        }
    };

    const handleHideTrip = async (page) => {
        if (!window.confirm(`Hide "${HARDCODED_TRIPS.find(t => t.page === page)?.location}" from the Group Trips page?`)) return;
        try {
            const res = await fetch(`${API_BASE_URL}/hidden-trips`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-section-password": SECTION_PASSWORD,
                },
                body: JSON.stringify({ page }),
            });
            const body = await res.json();
            if (body.success) {
                setHiddenPages(prev => [...prev, page]);
            } else {
                alert("❌ " + (body.message || "Failed to hide trip"));
            }
        } catch {
            alert("❌ Network error. Try again.");
        }
    };

    const handleRestoreTrip = async (page) => {
        try {
            const encoded = encodeURIComponent(page);
            const res = await fetch(`${API_BASE_URL}/hidden-trips/${encoded}`, {
                method: "DELETE",
                headers: { "x-section-password": SECTION_PASSWORD },
            });
            const body = await res.json();
            if (body.success) {
                setHiddenPages(prev => prev.filter(p => p !== page));
            } else {
                alert("❌ " + (body.message || "Failed to restore trip"));
            }
        } catch {
            alert("❌ Network error. Try again.");
        }
    };

    // ── Render ─────────────────────────────────────────────────────────────────
    if (loading) return <div className="text-center py-5">Loading all trips...</div>;

    return (
        <div className="table-responsive">

            {/* ── Dynamic Trips Table ── */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold mb-0" style={{ color: "#1e293b", fontSize: "20px" }}>Recent Trips</h3>
                <button
                    className="btn btn-sm d-flex align-items-center gap-2"
                    onClick={loadTrips}
                    style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#64748b", fontWeight: "500" }}
                >
                    <RefreshCw size={14} /> Refresh
                </button>
            </div>

            <table className="table table-hover align-middle mb-0" style={{ borderCollapse: "separate", borderSpacing: "0 8px" }}>
                <thead>
                    <tr style={{ background: "#f8fafc" }}>
                        <th style={{ border: "none", padding: "16px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Trip Details</th>
                        <th style={{ border: "none", padding: "16px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Travel Date</th>
                        <th style={{ border: "none", padding: "16px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Category</th>
                        <th style={{ border: "none", padding: "16px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Status</th>
                        <th style={{ border: "none", padding: "16px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }} className="text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {trips.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center py-5 text-muted">No trips found. Start by adding one!</td>
                        </tr>
                    ) : (
                        trips.map((trip) => (
                            <tr key={trip.id} style={{ background: "#ffffff", transition: "all 0.2s ease" }}>
                                <td style={{ padding: "16px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", borderLeft: "1px solid #f1f5f9", borderRadius: "12px 0 0 12px" }}>
                                    <div className="fw-bold" style={{ color: "#1e293b" }}>{trip.title}</div>
                                    <small className="text-muted" style={{ fontSize: "12px" }}>/{trip.slug}</small>
                                </td>
                                <td style={{ padding: "16px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", color: "#475569" }}>
                                    {trip.travel_date || <span className="text-muted italic">No date set</span>}
                                </td>
                                <td style={{ padding: "16px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9" }}>
                                    <span style={{
                                        padding: "5px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", textTransform: "uppercase",
                                        background: trip.category === "bachelorette" ? "#e0f2fe" : trip.category === "private" ? "#f3e8ff" : "#dcfce7",
                                        color: trip.category === "bachelorette" ? "#0369a1" : trip.category === "private" ? "#7e22ce" : "#15803d",
                                    }}>
                                        {trip.category}
                                    </span>
                                </td>
                                <td style={{ padding: "16px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9" }}>
                                    <div className={styles.statusToggleContainer}>
                                        <label className={styles.statusToggle}>
                                            <input type="checkbox" checked={trip.status === "published"} onChange={() => handleToggleStatus(trip)} />
                                            <span className={styles.toggleSlider}></span>
                                        </label>
                                        <span className={styles.statusLabel} style={{ color: trip.status === "published" ? "#15803d" : "#64748b" }}>
                                            {trip.status === "published" ? "Active" : "Inactive"}
                                        </span>
                                    </div>
                                </td>
                                <td className="text-end" style={{ padding: "16px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", borderRight: "1px solid #f1f5f9", borderRadius: "0 12px 12px 0" }}>
                                    <button className="btn btn-sm me-2" style={{ background: "#f1f5f9", color: "#0e4f52", border: "none" }} onClick={() => onEdit(trip)} title="Edit Trip">
                                        <Edit size={16} />
                                    </button>
                                    <button className="btn btn-sm" style={{ background: "#fef2f2", color: "#ef4444", border: "none" }} onClick={() => handleDelete(trip.id)} title="Delete Trip">
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* ── Hardcoded Group Trips Section ──────────────────────────────────── */}
            <div style={{ marginTop: "48px" }}>

                {/* Section Header */}
                <h3 className="fw-bold mb-1" style={{ color: "#1e293b", fontSize: "20px" }}>
                    Manage Hardcoded Group Trips
                </h3>
                <h5 style={{ color: "#1e293b80", fontSize: "14px" }}>(Note: Password is 654321)</h5>

                {/* ── Password Gate ── */}
                {!sectionUnlocked ? (
                    <div style={{ marginTop: "16px", maxWidth: "360px" }}>
                        <input
                            type={showPw ? "text" : "password"}
                            value={pwInput}
                            onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
                            onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                            placeholder="Enter section password"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: "10px",
                                border: `1px solid ${pwError ? "#ef4444" : "#e2e8f0"}`,
                                fontSize: "14px",
                                color: "#1e293b",
                                outline: "none",
                                marginBottom: "8px",
                                display: "block",
                            }}
                        />
                        {pwError && (
                            <p style={{ color: "#ef4444", fontSize: "12px", margin: "0 0 8px" }}>
                                Incorrect password. Try again.
                            </p>
                        )}
                        <button
                            onClick={handleUnlock}
                            style={{
                                padding: "10px 24px",
                                borderRadius: "10px",
                                border: "none",
                                background: "#0e4f52",
                                color: "#fff",
                                fontWeight: "600",
                                fontSize: "14px",
                                cursor: "pointer",
                            }}
                        >
                            Unlock
                        </button>
                    </div>

                ) : (
                    /* ── Unlocked: Trip Cards Grid ── */
                    <>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                {hardcodedLoading && <span style={{ color: "#64748b", fontSize: "13px" }}>Loading…</span>}
                                {hiddenPages.length > 0 && (
                                    <span style={{ background: "#fef2f2", color: "#ef4444", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>
                                        {hiddenPages.length} hidden from public
                                    </span>
                                )}
                                {hardcodedError && <span style={{ color: "#ef4444", fontSize: "13px" }}>{hardcodedError}</span>}
                            </div>
                            <button
                                onClick={fetchHiddenPages}
                                style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#64748b", borderRadius: "10px", padding: "6px 14px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
                            >
                                <RefreshCw size={13} /> Refresh
                            </button>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
                            {HARDCODED_TRIPS.map((trip) => {
                                const isHidden = hiddenPages.includes(trip.page);
                                return (
                                    <div key={trip.page} style={{
                                        background: isHidden ? "#f8fafc" : "#ffffff",
                                        border: `1px solid ${isHidden ? "#e2e8f0" : "#f1f5f9"}`,
                                        borderRadius: "16px",
                                        padding: "20px",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "12px",
                                        opacity: isHidden ? 0.65 : 1,
                                        transition: "all 0.25s ease",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}>
                                        {/* HIDDEN ribbon */}
                                        {isHidden && (
                                            <div style={{
                                                position: "absolute", top: "14px", right: "-22px",
                                                background: "#ef4444", color: "#fff",
                                                fontSize: "9px", fontWeight: "700",
                                                padding: "4px 28px",
                                                transform: "rotate(35deg)",
                                                letterSpacing: "1px",
                                                boxShadow: "0 2px 8px rgba(239,68,68,0.4)",
                                            }}>HIDDEN</div>
                                        )}

                                        {/* Trip Info */}
                                        <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                                            <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: isHidden ? "#fee2e2" : "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                                <MapPin size={18} color={isHidden ? "#ef4444" : "#15803d"} />
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div className="fw-bold" style={{ color: "#1e293b", fontSize: "15px", lineHeight: 1.3 }}>
                                                    {trip.location}
                                                </div>
                                                <small style={{ color: "#64748b", fontSize: "12px" }}>{trip.date}</small>
                                            </div>
                                        </div>

                                        {/* Code + Route */}
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                            <span style={{ background: "#0e4f5215", color: "#0e4f52", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.5px" }}>
                                                {trip.code}
                                            </span>
                                            <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                                <Link2Off size={11} />{trip.page}
                                            </span>
                                        </div>

                                        {/* Status Badge */}
                                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: isHidden ? "#ef4444" : "#22c55e", flexShrink: 0 }} />
                                            <span style={{ fontSize: "12px", color: isHidden ? "#ef4444" : "#15803d", fontWeight: "600" }}>
                                                {isHidden ? "Hidden from public" : "Visible on Group Trips page"}
                                            </span>
                                        </div>

                                        {/* Action Button */}
                                        <div style={{ marginTop: "4px" }}>
                                            {isHidden ? (
                                                <button
                                                    onClick={() => handleRestoreTrip(trip.page)}
                                                    style={{
                                                        width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                                                        background: "#f0fdf4", color: "#15803d",
                                                        border: "1px solid #bbf7d0", borderRadius: "10px",
                                                        padding: "10px 0", fontSize: "13px", fontWeight: "600",
                                                        cursor: "pointer", transition: "all 0.15s ease",
                                                    }}
                                                >
                                                    <RotateCcw size={14} /> Restore to Group Page
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleHideTrip(trip.page)}
                                                    style={{
                                                        width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                                                        background: "#fef2f2", color: "#ef4444",
                                                        border: "1px solid #fecaca", borderRadius: "10px",
                                                        padding: "10px 0", fontSize: "13px", fontWeight: "600",
                                                        cursor: "pointer", transition: "all 0.15s ease",
                                                    }}
                                                >
                                                    <Trash2 size={14} /> Delete from Group Page
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Lock again */}
                        <div style={{ marginTop: "20px", textAlign: "right" }}>
                            <button
                                onClick={() => { setSectionUnlocked(false); setPwInput(""); }}
                                style={{ background: "none", border: "1px solid #e2e8f0", color: "#94a3b8", borderRadius: "10px", padding: "6px 14px", fontSize: "12px", fontWeight: "600", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                            >
                                <Lock size={12} /> Lock Section
                            </button>
                        </div>
                    </>
                )}
            </div>
            {/* ─────────────────────────────────────────────────────────────────── */}
        </div>
    );
};

export default ManageTrips;
