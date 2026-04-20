import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { fetchDestinations } from "../services/destinationService";
import { API_BASE_URL } from "../config/api";
import { COMMON_TRIP_FAQS } from "../data/TripSpecificFaqConstants";
import styles from './AdminForms.module.css';
import ImageUpload from "./components/ImageUpload";
import { PlusCircle, Trash2, Image as ImageIcon, CreditCard, Info, DollarSign, List, HelpCircle, MapPin, Calendar, Link as LinkIcon, Hash } from 'lucide-react';

const AddDestination = forwardRef(({ category = "group", editTrip = null, onClearEdit = null }, ref) => {

  useImperativeHandle(ref, () => ({
    saveDraft: async () => {
      // Create a specialized draft submission that doesn't alert the user
      // and sets status to draft
      await performSubmit(true);
    }
  }));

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
    description: "",
    image: null
  });

  const [pricing, setPricing] = useState([
    {
      label: "EARLY BIRD",
      title: "Trip Price",
      price: "",
      sub_text: "Per Person",
      note: ""
    }
  ]);


  const [highlights, setHighlights] = useState([null]);

  const [itinerary, setItinerary] = useState([
    { day: 1, title: "", description: "", image: null }
  ]);

  const [inclusions, setInclusions] = useState([""]);
  const [exclusions, setExclusions] = useState([""]);

  const [faqs, setFaqs] = useState([
    { question: "Where do I have to fly in and fly out of?", answer: "" },
    { question: "Who is this trip for?", answer: "This trip is designed for travelers who seek unique, luxury experiences. This trip is open to all travelers 18+." },
    { question: "What is the payment structure?", answer: COMMON_TRIP_FAQS.payment("60 days before departure") },
    { question: "What is the cancellation policy?", answer: COMMON_TRIP_FAQS.cancellation },
    { question: "Is travel insurance required?", answer: COMMON_TRIP_FAQS.insurance }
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
          description: intro.description,
          image_url: intro.image_url,
          new_image: intro.image instanceof File
        })
      );

      formData.append(
        "pricing_section",
        JSON.stringify(pricing));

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

      formData.append("inclusions", JSON.stringify(inclusions));
      formData.append("exclusions", JSON.stringify(exclusions));
      formData.append("faqs", JSON.stringify(faqs));
      formData.append("category", category);
      if (isAutoDraft) {
        formData.append("status", "draft");
      }

      // ---------------- FILES ----------------

      // thumbnail (single)
      if (thumbnail) {
        formData.append("thumbnail", thumbnail);
      }

      // 🔥 gallery order (LOCKED)
      // We only append files that are actually selected (File objects)

      // 1️⃣ intro image
      if (intro.image instanceof File) {
        formData.append("gallery", intro.image);
      }

      // 2️⃣ highlights images
      highlights.forEach(img => {
        if (img instanceof File) {
          formData.append("gallery", img);
        }
      });

      // 3️⃣ itinerary images (day-wise)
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
          alert(data.message || `❌ Destination ${isEditMode ? 'update' : 'add'} failed`);
        }
        return;
      }

      if (!isAutoDraft) {
        alert(`✅ Destination ${isEditMode ? 'updated' : 'added'} successfully`);
      }

      if (isEditMode && !isAutoDraft) {
        resetForm();
      }

      // Refresh list
      fetchDestinations(category).then(setDestinations);

    } catch (err) {
      console.error(err);
      if (!isAutoDraft) {
        alert("❌ Something went wrong");
      }
    }
  };


  useEffect(() => {
    fetchDestinations(category)
      .then((data) => {
        setDestinations(data);
      })
  }, [category]);

  // Handle external edit trigger
  useEffect(() => {
    if (editTrip && editTrip.category === category) {
      handleEdit(editTrip);
      if (onClearEdit) onClearEdit(); // Clear the trigger in parent
    }
  }, [editTrip, category]);


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/destinations/${id}`,
        { method: "DELETE" }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      // UI se bhi hata do
      setDestinations(destinations.filter(d => d.id !== id));

      alert("✅ Trip deleted");

    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    }
  };

  const handleEdit = async (trip) => {
    try {
      // Fresh fetch for full data
      const res = await fetch(`${API_BASE_URL}/destinations/${trip.slug}`);
      if (!res.ok) throw new Error("Failed to fetch full trip details");
      const data = await res.json();

      setIsEditMode(true);
      setEditingId(data.id);
      setThumbnailUrl(data.thumbnail_url || null);

      // card info
      setCard({
        title: data.title || "",
        location: data.location || "",
        date: data.travel_date || "",
        code: data.code || "",
        slug: data.slug || "",
        payment_link: data.payment_link || ""
      });

      // intro
      let introData = data.intro;
      if (typeof introData === "string") {
        try { introData = JSON.parse(introData); } catch (e) { introData = {}; }
      }
      setIntro({
        title: introData?.title || "",
        description: introData?.description || "",
        image_url: introData?.image_url || null,
        image: null
      });

      // pricing
      let pricingData = data.pricing_section;
      if (typeof pricingData === "string") {
        try { pricingData = JSON.parse(pricingData); } catch (e) { pricingData = []; }
      }
      setPricing(Array.isArray(pricingData) && pricingData.length > 0 ? pricingData : [{
        label: "EARLY BIRD",
        title: "Trip Price",
        price: "",
        sub_text: "Per Person",
        note: ""
      }]);

      // highlights
      let highlightsData = data.highlights;
      if (typeof highlightsData === "string") {
        try { highlightsData = JSON.parse(highlightsData); } catch (e) { highlightsData = []; }
      }
      setHighlights(Array.isArray(highlightsData) && highlightsData.length > 0
        ? highlightsData
        : [null]
      );

      // itinerary
      let itinData = data.itinerary;
      if (typeof itinData === "string") {
        try { itinData = JSON.parse(itinData); } catch (e) { itinData = []; }
      }
      setItinerary((itinData || []).map(day => ({
        ...day,
        image: null
      })));

      // inclusions
      let inclusionsData = data.inclusions;
      if (typeof inclusionsData === "string") {
        try { inclusionsData = JSON.parse(inclusionsData); } catch (e) { inclusionsData = [""]; }
      }
      setInclusions(Array.isArray(inclusionsData) ? inclusionsData : [""]);

      // exclusions
      let exclusionsData = data.exclusions;
      if (typeof exclusionsData === "string") {
        try { exclusionsData = JSON.parse(exclusionsData); } catch (e) { exclusionsData = [""]; }
      }
      setExclusions(Array.isArray(exclusionsData) ? exclusionsData : [""]);

      // faqs
      let faqsData = data.faqs;
      if (typeof faqsData === "string") {
        try { faqsData = JSON.parse(faqsData); } catch (e) { faqsData = []; }
      }
      setFaqs(Array.isArray(faqsData) && faqsData.length > 0 ? faqsData : [
        { question: "Where do I have to fly in and fly out of?", answer: "" },
        { question: "Who is this trip for?", answer: "This trip is designed for travelers who seek unique, luxury experiences. This trip is open to all travelers 18+." },
        { question: "What is the payment structure?", answer: COMMON_TRIP_FAQS.payment("60 days before departure") },
        { question: "What is the cancellation policy?", answer: COMMON_TRIP_FAQS.cancellation },
        { question: "Is travel insurance required?", answer: COMMON_TRIP_FAQS.insurance }
      ]);

      // Scroll to top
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
    setIntro({ title: "", description: "", image: null, image_url: null });
    setPricing([{ label: "EARLY BIRD", title: "Trip Price", price: "", sub_text: "Per Person", note: "" }]);
    setHighlights([null]);
    setItinerary([{ day: 1, title: "", description: "", image: null }]);
    setInclusions([""]);
    setExclusions([""]);
    setFaqs([
      { question: "Where do I have to fly in and fly out of?", answer: "" },
      { question: "Who is this trip for?", answer: "This trip is designed for travelers who seek unique, luxury experiences. This trip is open to all travelers 18+." },
      { question: "What is the payment structure?", answer: COMMON_TRIP_FAQS.payment("60 days before departure") },
      { question: "What is the cancellation policy?", answer: COMMON_TRIP_FAQS.cancellation },
      { question: "Is travel insurance required?", answer: COMMON_TRIP_FAQS.insurance }
    ]);
  };


  // ================= UI =================
  return (
    <div className="container-fluid bg-light py-4 ">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold" style={{ color: '#1e293b', fontSize: '24px' }}>
            {isEditMode ? `Edit Trip: ${card.title}` : `Create ${category === "group" ? "Group Trip" : "Private Trip"}`}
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
              {category !== "private" && (
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Stripe / Payment Link</label>
                  <input className={styles.input} placeholder="https://buy.stripe.com/..." value={card.payment_link} onChange={(e) => setCard({ ...card, payment_link: e.target.value })} />
                </div>
              )}
            </div>
          </div>

          <div className={styles.grid2}>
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

            {/* INTRO HERO IMAGE */}
            <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
              <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                <ImageIcon size={18} className="text-muted" /> Intro Section Image
              </div>
              <div className="card-body p-4">
                <ImageUpload 
                  value={intro.image}
                  previewUrl={intro.image_url}
                  onChange={(file) => setIntro({ ...intro, image: file })}
                  onClear={() => setIntro({ ...intro, image: null })}
                />
              </div>
            </div>
          </div>

          {/* INTRO TEXT */}
          <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
              <Info size={18} className="text-muted" /> Intro Section Content
            </div>
            <div className="card-body p-4">
              <div className={styles.inputGroup}>
                <label className={styles.label}>Intro Title</label>
                <input className={styles.input} placeholder="e.g. Welcome to Japan" value={intro.title} onChange={(e) => setIntro({ ...intro, title: e.target.value })} />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Intro Description</label>
                <textarea className={styles.textarea} rows="4" placeholder="Briefly describe the trip experience..." value={intro.description} onChange={(e) => setIntro({ ...intro, description: e.target.value })} />
              </div>
            </div>
          </div>

          {/* PRICING SECTION */}
          <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
              <DollarSign size={18} className="text-muted" /> Pricing Section
            </div>
            <div className="card-body p-4">
              {pricing.map((p, i) => (
                <div key={i} className={styles.dynamicCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardTitle}>Price Card #{i + 1}</span>
                    <button type="button" className={styles.deleteBtn} onClick={() => {
                      const copy = [...pricing];
                      copy.splice(i, 1);
                      setPricing(copy);
                    }}>Delete Card</button>
                  </div>
                  <div className={styles.grid2}>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Label (e.g. EARLY BIRD)</label>
                      <input className={styles.input} value={p.label} onChange={(e) => { const copy = [...pricing]; copy[i].label = e.target.value; setPricing(copy); }} />
                    </div>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Title (e.g. Trip Price)</label>
                      <input className={styles.input} value={p.title} onChange={(e) => { const copy = [...pricing]; copy[i].title = e.target.value; setPricing(copy); }} />
                    </div>
                  </div>
                  <div className={styles.grid3}>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Price</label>
                      <input className={styles.input} value={p.price} onChange={(e) => { const copy = [...pricing]; copy[i].price = e.target.value; setPricing(copy); }} />
                    </div>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Sub Text (e.g. Per Person)</label>
                      <input className={styles.input} value={p.sub_text} onChange={(e) => { const copy = [...pricing]; copy[i].sub_text = e.target.value; setPricing(copy); }} />
                    </div>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Note (e.g. Last 4 Seats)</label>
                      <input className={styles.input} value={p.note} onChange={(e) => { const copy = [...pricing]; copy[i].note = e.target.value; setPricing(copy); }} />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" className={styles.addBtn} onClick={() => setPricing([...pricing, { label: "", title: "", price: "", sub_text: "Per Person", note: "" }])}>
                <PlusCircle size={18} /> Add Price Card
              </button>
            </div>
          </div>


          {/* HIGHLIGHTS */}
          <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
              <List size={18} className="text-muted" /> Highlights
            </div>
            <div className="card-body p-4">
              <div className="row g-3">
                {highlights.map((h, i) => (
                  <div key={i} className="col-md-6">
                    <div className="border rounded p-4 bg-light">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="small fw-bold text-muted">Highlight Image #{i + 1}</span>
                        <button type="button" className={styles.deleteBtn} onClick={() => {
                          const copy = [...highlights];
                          copy.splice(i, 1);
                          setHighlights(copy);
                        }}>Remove Section</button>
                      </div>
                      <ImageUpload 
                        value={h instanceof File ? h : null}
                        previewUrl={h && h.image_url ? h.image_url : null}
                        onChange={(file) => {
                          const copy = [...highlights];
                          copy[i] = file;
                          setHighlights(copy);
                        }}
                        onClear={() => {
                          const copy = [...highlights];
                          copy[i] = null;
                          setHighlights(copy);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className={styles.addBtn + " mt-3"} onClick={() => setHighlights([...highlights, null])}>
                <PlusCircle size={18} /> Add Highlight
              </button>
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
                    <span className={styles.cardTitle}>Day {i + 1} Details</span>
                    <button type="button" className={styles.deleteBtn} onClick={() => {
                      const copy = [...itinerary];
                      copy.splice(i, 1);
                      setItinerary(copy);
                    }}>Delete Day</button>
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Day Title</label>
                    <input className={styles.input} placeholder={`e.g. Arrival in Tokyo`} value={day.title} onChange={(e) => { const copy = [...itinerary]; copy[i].title = e.target.value; setItinerary(copy); }} />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Description</label>
                    <textarea className={styles.textarea} rows="3" placeholder="What happens on this day?" value={day.description} onChange={(e) => { const copy = [...itinerary]; copy[i].description = e.target.value; setItinerary(copy); }} />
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

          {/* INCLUSIONS / EXCLUSIONS */}
          <div className={styles.grid2}>
            <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
              <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                <PlusCircle size={18} className="text-muted" /> Inclusions
              </div>
              <div className="card-body p-4">
                {inclusions.map((inclusion, i) => (
                  <div key={i} className="d-flex mb-3 gap-2 align-items-center">
                    <input className={styles.input} value={inclusion} onChange={(e) => { const copy = [...inclusions]; copy[i] = e.target.value; setInclusions(copy); }} />
                    <button type="button" className={styles.deleteBtn} onClick={() => { const copy = [...inclusions]; copy.splice(i, 1); setInclusions(copy); }}><Trash2 size={14} /></button>
                  </div>
                ))}
                <button type="button" className={styles.addBtn} onClick={() => setInclusions([...inclusions, ""])}>+ Add Inclusion</button>
              </div>
            </div>

            <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
              <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
                <Trash2 size={18} className="text-muted" /> Exclusions
              </div>
              <div className="card-body p-4">
                {exclusions.map((exclusion, i) => (
                  <div key={i} className="d-flex mb-3 gap-2 align-items-center">
                    <input className={styles.input} value={exclusion} onChange={(e) => { const copy = [...exclusions]; copy[i] = e.target.value; setExclusions(copy); }} />
                    <button type="button" className={styles.deleteBtn} onClick={() => { const copy = [...exclusions]; copy.splice(i, 1); setExclusions(copy); }}><Trash2 size={14} /></button>
                  </div>
                ))}
                <button type="button" className={styles.addBtn} onClick={() => setExclusions([...exclusions, ""])}>+ Add Exclusion</button>
              </div>
            </div>
          </div>

          {/* FAQs SECTION */}
          <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '16px' }}>
            <div className="card-header bg-white py-3 fw-bold d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #f1f5f9', color: '#1e293b', borderRadius: '16px 16px 0 0' }}>
              <HelpCircle size={18} className="text-muted" /> Common Questions (FAQs)
            </div>
            <div className="card-body p-4">
              {faqs.map((faq, i) => (
                <div key={i} className={styles.dynamicCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardTitle}>FAQ #{i + 1}</span>
                    <button type="button" className={styles.deleteBtn} onClick={() => {
                      const copy = [...faqs];
                      copy.splice(i, 1);
                      setFaqs(copy);
                    }}>Delete FAQ</button>
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Question</label>
                    <input className={styles.input + " fw-bold"} value={faq.question} onChange={(e) => { const copy = [...faqs]; copy[i].question = e.target.value; setFaqs(copy); }} />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Answer</label>
                    <textarea className={styles.textarea} rows="3" value={faq.answer} onChange={(e) => { const copy = [...faqs]; copy[i].answer = e.target.value; setFaqs(copy); }} />
                  </div>
                </div>
              ))}
              <button type="button" className={styles.addBtn} onClick={() => setFaqs([...faqs, { question: "", answer: "" }])}>
                <PlusCircle size={18} /> Add Custom FAQ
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

        </form >
      </div ><br />
    </div >
  );
});

export default AddDestination;
