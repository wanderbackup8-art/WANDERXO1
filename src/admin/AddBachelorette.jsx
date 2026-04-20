import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { fetchDestinations } from "../services/destinationService";
import { API_BASE_URL } from "../config/api";
import styles from './AdminForms.module.css';
import ImageUpload from "./components/ImageUpload";
import { PlusCircle, Trash2, Image as ImageIcon, Info, Calendar, List, HelpCircle, MapPin, Hash, Sparkles } from 'lucide-react';

const AddBachelorette = forwardRef(({ editTrip = null, onClearEdit = null }, ref) => {

    useImperativeHandle(ref, () => ({
        saveDraft: async () => {
            await performSubmit(true);
        }
    }));
    const category = "bachelorette";
    const [destinations, setDestinations] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [card, setCard] = useState({
        title: "",
        location: "",
        date: "",
        code: "",
        slug: "",
        payment_link: ""
    });

    const [thumbnail, setThumbnail] = useState(null);
    const [thumbnailUrl, setThumbnailUrl] = useState(null);

    const [intro, setIntro] = useState({
        title: "",
        script_title: "",
        tagline: "",
        description: "",
        image_url: null,
        // hero_overlay: null,
        // hero_overlay_url: null,
        moodboard: null,
        moodboard_url: null
    });


    const [highlights, setHighlights] = useState([]);

    const [itinerary, setItinerary] = useState([
        { day: 1, title: "", description: "", image: null }
    ]);


    // ================= SUBMIT =================
    const handleSubmit = async (e) => {
        e.preventDefault();
        await performSubmit(false);
    };

    const performSubmit = async (isAutoDraft = false) => {
        try {
            const formData = new FormData();

            // ---------------- TEXT DATA ----------------
            formData.append("card", JSON.stringify(card));

            formData.append(
                "intro",
                JSON.stringify({
                    title: intro.title,
                    script_title: intro.script_title,
                    tagline: intro.tagline,
                    description: intro.description,
                    image_url: intro.image_url,
                    // hero_overlay_url: intro.hero_overlay_url,
                    moodboard_url: intro.moodboard_url,
                    // new_hero_overlay: intro.hero_overlay instanceof File,
                    new_moodboard: intro.moodboard instanceof File
                })
            );

            formData.append("pricing_section", JSON.stringify([]));

            formData.append(
                "highlights",
                JSON.stringify(
                    highlights.map((h) => ({
                        image_url: h && h.image_url ? h.image_url : null,
                        new_image: h instanceof File
                    }))
                )
            );

            formData.append(
                "itinerary",
                JSON.stringify(
                    itinerary.map(day => ({
                        day: day.day,
                        title: day.title,
                        description: day.description,
                        image_url: day.image_url,
                        new_image: day.image instanceof File
                    }))
                )
            );

            formData.append("category", category);
            if (isAutoDraft) {
                formData.append("status", "draft");
            }

            // ---------------- FILES ----------------
            if (thumbnail) {
                formData.append("thumbnail", thumbnail);
            }

            // 🔥 gallery order (LOCKED)
            // 1. Hero Overlay (DISABLED)
            /*
            if (intro.hero_overlay instanceof File) {
                formData.append("gallery", intro.hero_overlay);
            }
            */
            // 2. Moodboard
            if (intro.moodboard instanceof File) {
                formData.append("gallery", intro.moodboard);
            }

            highlights.forEach(img => {
                if (img instanceof File) {
                    formData.append("gallery", img);
                }
            });

            itinerary.forEach(day => {
                if (day.image instanceof File) {
                    formData.append("gallery", day.image);
                }
            });

            // ---------------- API CALL ----------------
            const url = isEditMode
                ? `${API_BASE_URL}/destinations/${editingId}`
                : `${API_BASE_URL}/destinations`;

            const method = isEditMode ? "PUT" : "POST";

            const res = await fetch(url, {
                method: method,
                body: formData
            });

            const data = await res.json();

            if (!res.ok) {
                if (!isAutoDraft) {
                    alert(data.message || `❌ Bachelorette ${isEditMode ? 'update' : 'add'} failed`);
                }
                return;
            }

            if (!isAutoDraft) {
                alert(`✅ Bachelorette ${isEditMode ? 'updated' : 'added'} successfully`);
            }

            if (isEditMode && !isAutoDraft) {
                resetForm();
            }

            fetchDestinations(category).then(setDestinations);

        } catch (err) {
            console.error(err);
            if (!isAutoDraft) {
                alert("❌ Something went wrong");
            }
        }
    };

    useEffect(() => {
        fetchDestinations(category).then(setDestinations);
    }, []);

    // Handle external edit trigger
    useEffect(() => {
        if (editTrip && editTrip.category === category) {
            handleEdit(editTrip);
            if (onClearEdit) onClearEdit(); // Clear the trigger in parent
        }
    }, [editTrip, category]);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this trip?");
        if (!confirmDelete) return;

        try {
            const res = await fetch(`${API_BASE_URL}/destinations/${id}`, { method: "DELETE" });
            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Delete failed");
                return;
            }

            setDestinations(destinations.filter(d => d.id !== id));
            alert("✅ Trip deleted");

        } catch (err) {
            console.error(err);
            alert("❌ Something went wrong");
        }
    };

    const handleEdit = async (trip) => {
        try {
            // Fresh fetch for full data to ensure we have intro, itinerary, etc.
            const res = await fetch(`${API_BASE_URL}/destinations/${trip.slug}`);
            if (!res.ok) throw new Error("Failed to fetch full trip details");
            const fullTrip = await res.json();

            // Use fullTrip data if available, otherwise fallback to trip
            const data = fullTrip || trip;

            setIsEditMode(true);
            setEditingId(data.id);
            setThumbnailUrl(data.thumbnail_url || null);

            setCard({
                title: data.title || "",
                location: data.location || "",
                date: data.travel_date || "",
                code: data.code || "",
                slug: data.slug || "",
                payment_link: data.payment_link || ""
            });

            // Ensure intro is an object
            let introData = data.intro;
            if (typeof introData === "string") {
                try { introData = JSON.parse(introData); } catch (e) { introData = {}; }
            }

            setIntro({
                title: introData?.title || "",
                script_title: introData?.script_title || "",
                tagline: introData?.tagline || "",
                description: introData?.description || "",
                image_url: introData?.image_url || null,
                // hero_overlay_url: introData?.hero_overlay_url || null,
                moodboard_url: introData?.moodboard_url || introData?.image_url || null,
                // hero_overlay: null,
                moodboard: null
            });

            setHighlights(data.highlights || []);

            // Ensure itinerary is an array
            let itinData = data.itinerary;
            if (typeof itinData === "string") {
                try { itinData = JSON.parse(itinData); } catch (e) { itinData = []; }
            }
            setItinerary((itinData || []).map(day => ({ ...day, image: null })));

            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (err) {
            console.error("Error fetching trip for edit:", err);
            alert("❌ Failed to load complete trip data for editing.");
        }
    };

    const resetForm = () => {
        setIsEditMode(false);
        setEditingId(null);
        setCard({ title: "", location: "", date: "", code: "", slug: "", payment_link: "" });
        setThumbnail(null);
        setThumbnailUrl(null);
        setIntro({ title: "", script_title: "", tagline: "", description: "", image_url: null, /*hero_overlay: null, hero_overlay_url: null,*/ moodboard: null, moodboard_url: null });
        setHighlights([]);
        setItinerary([{ day: 1, title: "", description: "", image: null }]);
    };

    return (
        <div className="container-fluid bg-light py-4">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold" style={{ color: '#1e293b', fontSize: '24px' }}>
                        {isEditMode ? `Edit Trip: ${card.title}` : `Create Bachelorette Trip`}
                    </h2>
                    {isEditMode && (
                        <button 
                            className="btn btn-sm px-3" 
                            onClick={resetForm}
                            style={{ background: '#f1f5f9', color: '#64748b', border: 'none', fontWeight: '600' }}
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit}>
                    {/* CARD INFO */}
                    <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                        <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                            <Info size={18} className="text-muted" /> Card Information
                        </div>
                        <div className="card-body p-4">
                            <div className={styles.grid3}>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Trip Title</label>
                                    <input className={styles.input} placeholder="e.g. Cherry Blossom Japan" value={card.title} onChange={(e) => setCard({ ...card, title: e.target.value })} />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Location</label>
                                    <input className={styles.input} placeholder="e.g. Tokyo, Japan" value={card.location} onChange={(e) => setCard({ ...card, location: e.target.value })} />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Travel Date</label>
                                    <input className={styles.input} placeholder="e.g. 15th May - 24th May, 2026" value={card.date} onChange={(e) => setCard({ ...card, date: e.target.value })} />
                                </div>
                            </div>
                            <div className={styles.grid2}>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Airport Code</label>
                                    <input className={styles.input} placeholder="e.g. NRT" value={card.code} onChange={(e) => setCard({ ...card, code: e.target.value })} />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>URL Slug (Unique)</label>
                                    <input className={styles.input} placeholder="e.g. japan-trips" value={card.slug} onChange={(e) => setCard({ ...card, slug: e.target.value })} />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Stripe / Payment Link</label>
                                <input className={styles.input} placeholder="https://buy.stripe.com/..." value={card.payment_link} onChange={(e) => setCard({ ...card, payment_link: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    {/* THUMBNAIL */}
                    <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                        <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                            <ImageIcon size={18} className="text-muted" /> Thumbnail Image
                        </div>
                        <div className="card-body p-4">
                            <ImageUpload 
                                value={thumbnail}
                                previewUrl={thumbnailUrl}
                                onChange={setThumbnail}
                                onClear={() => setThumbnail(null)}
                            />
                        </div>
                    </div>
                {/* HERO & MOODBOARD */}
                <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                    <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                        <Sparkles size={18} className="text-muted" /> Hero & Moodboard Section
                    </div>
                    <div className="card-body p-4">
                        <div className={styles.grid2}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Hero Title</label>
                                <input className={styles.input} placeholder="e.g. Mykonos Magic" value={intro.title} onChange={(e) => setIntro({ ...intro, title: e.target.value })} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Script Subtitle</label>
                                <input className={styles.input} placeholder="e.g. Bachelorette" value={intro.script_title} onChange={(e) => setIntro({ ...intro, script_title: e.target.value })} />
                            </div>
                        </div>
                        
                        <div className="row mt-3">
                            {/* 
                            <div className="col-md-6 mb-3">
                                <ImageUpload 
                                    label="Hero Overlay"
                                    value={intro.hero_overlay}
                                    previewUrl={intro.hero_overlay_url}
                                    onChange={(file) => setIntro({ ...intro, hero_overlay: file })}
                                    onClear={() => setIntro({ ...intro, hero_overlay: null })}
                                />
                            </div>
                            */}
                            <div className="col-md-12 mb-3">
                                <ImageUpload 
                                    label="Moodboard Image"
                                    value={intro.moodboard}
                                    previewUrl={intro.moodboard_url}
                                    onChange={(file) => setIntro({ ...intro, moodboard: file })}
                                    onClear={() => setIntro({ ...intro, moodboard: null })}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ITINERARY */}
                <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
                    <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                        <Calendar size={18} className="text-muted" /> Daily Itinerary
                    </div>
                    <div className="card-body p-4">
                        {itinerary.map((day, i) => (
                            <div key={i} className={styles.dynamicCard}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.cardTitle}>Day {i + 1}</span>
                                    <button type="button" className={styles.deleteBtn} onClick={() => {
                                        const copy = [...itinerary];
                                        copy.splice(i, 1);
                                        setItinerary(copy);
                                    }}>Remove Day</button>
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Title</label>
                                    <input className={styles.input} value={day.title} onChange={(e) => { const copy = [...itinerary]; copy[i].title = e.target.value; setItinerary(copy); }} />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Description</label>
                                    <textarea className={styles.textarea} rows="3" value={day.description} onChange={(e) => { const copy = [...itinerary]; copy[i].description = e.target.value; setItinerary(copy); }} />
                                </div>
                                <div className="mt-3">
                                    <ImageUpload 
                                        label="Day Image"
                                        value={day.image}
                                        previewUrl={day.image_url}
                                        onChange={(file) => {
                                            const copy = [...itinerary];
                                            copy[i].image = file;
                                            setItinerary(copy);
                                        }}
                                        onClear={() => {
                                            const copy = [...itinerary];
                                            copy[i].image = null;
                                            setItinerary(copy);
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                        <button type="button" className={styles.addBtn} onClick={() => setItinerary([...itinerary, { day: itinerary.length + 1, title: "", description: "", image: null }])}>
                            <PlusCircle size={18} /> Add Day to Itinerary
                        </button>
                    </div>
                </div>

                <div className="text-end mb-4">
                    <button 
                        className="btn px-5 py-2 fw-bold text-white shadow-sm"
                        style={{ background: '#0e4f52', borderRadius: '10px', transition: 'all 0.3s ease' }}
                    >
                        {isEditMode ? "Update Everything" : "Save Destination"}
                    </button>
                </div>
            </form>
        </div>
    </div>
);
});

export default AddBachelorette;
