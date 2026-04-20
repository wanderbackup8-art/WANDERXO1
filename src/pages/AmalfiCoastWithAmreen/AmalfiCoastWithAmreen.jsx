import React, { useState, useEffect } from 'react';
import './AmalfiCoastWithAmreen.css';
import GeneralFAQ from "../../components/GeneralFAQ/GeneralFAQ";
import { AMALFI_FAQS } from "../../data/TripSpecificFaqConstants";
import amalfi from "../../assets/images/italy1.jpeg";
import italy2 from "../../assets/images/italy2.jpeg";
import italy3 from "../../assets/images/italy3.jpeg";
import italy4 from "../../assets/images/italy4.jpeg";
import italy5 from "../../assets/images/italy5.jpeg";
import italy6 from "../../assets/images/italy6.jpeg";
import italy7 from "../../assets/images/italy7.jpeg";
import highlight1 from "../../assets/images/highlight1.jpeg";
import highlight2 from "../../assets/images/highlight2.jpeg";
import highlight3 from "../../assets/images/highlight3.jpeg";
import highlight4 from "../../assets/images/highlight4.jpeg";
import italyhero2 from "../../assets/images/amreen cover.jpeg";


// --- DATA CONSTANTS ---
const TOUR_DATA = {
    title: "Amalfi Coast with Amreen",
    days: [
        {
            day: 1,
            title: "Day 1: Ciao, Amalfi!",
            desc: `Arrival & Welcome to La Dolce Vita
• Arrive at Naples International Airport
• Scenic coastal transfer to the Amalfi Coast
• Check-in to our hotel overlooking the Mediterranean
• Time to unwind and soak in the first views of the coastline

Evening:
• Welcome dinner with the group
• Meet your fellow travelers and trip host Amreen
• Italian food, wine, and your first Amalfi sunset 🌙`,
            highlight: "Arrival & Welcome Dinner\nOvernight in Amalfi Coast",
            image: amalfi
        }, {
            day: 2,
            title: "Day 2: Capri boat day",
            desc: `• Private boat excursion along the Amalfi Coast
Take a ferry to Capri 
• Cruise to the glamorous island of 

Highlights:
• The famous Faraglioni rock formations
• Swimming stops in the turquoise sea
• Blue Grotto

Free time to explore:
• Capri town
• Luxury boutiques
• Seaside lunch spots`,
            highlight: "Capri Boat Excursion\nOvernight in Amalfi Coast",
            image: italy2
        }, {
            day: 3,
            title: "Day 3: Pompeii, Herculaneum & Naples",
            desc: `Day we explore the rich history of the region with a journey to some of Southern Italy’s most iconic sites.

Begin the day at Pompeii Archaeological Park, the ancient Roman city preserved after the eruption of Mount Vesuvius in 79 AD. Walk through its remarkably preserved streets, homes, and temples while discovering what life was like in Roman times.

Continue to Herculaneum Archaeological Park, another ancient city buried by the same eruption, known for its incredibly well-preserved houses, mosaics, and frescoes.

The day concludes in Naples, one of Italy’s most vibrant cities and the birthplace of pizza. Enjoy time to explore the historic center and savor an authentic Neapolitan pizza at the legendary L'Antica Pizzeria da Michele before returning to the Amalfi Coast.`,
            highlight: "Pompeii & Naples Exploration",
            image: italy3
        }, {
            day: 4,
            title: "Day 4: Italian Cooking lessons and wine tasting",
            desc: `• Learn your way around an Italian kitchen during this farm-to-table experience, including a terraced gardens visit and cooking class, topped off with a meal.
• Harvest fresh ingredients from the vegetable garden and take your cue from an expert chef as you create Italian local dishes such as bruschetta, pasta, and stuffed zucchini flowers.

Then sit down to enjoy the fruits of your labor, complemented by local wine. Later proceed for wine tasting.`,
            highlight: "Cooking Class & Wine Tasting",
            image: italy4
        }, {
            day: 5,
            title: "Day 5: Your Amalfi, Your Way",
            desc: `Free Day to Explore, Relax or Indulge.

Recommendations: 
Arienzo Beach Club [reservations required].
Located on one of the most beautiful beaches in Positano away from the crowd and noise of the center.
Celebrate the real Positano Beach Club life style and enjoy not only enchanting venue, but also a traditional Positanese cuisine, an amazing view and crystal water, a professional beach waiter attendant, a great selection of famous and signature cocktails, wine and beer, good food, nice music and cliff jump fun.`,
            highlight: "Free Day / Beach Club Vibes",
            image: italy5
        }, {
            day: 6,
            title: "Day 6: Day trip to Naples & Street Food Experience",
            desc: `"Vedi Napoli e poi muori" — means after seeing Naples, you’ve seen one of the greatest sights in life. This iconic phrase captures the spirit of a city overflowing with life, history, and irresistible flavor. 

On this private walking tour, your expert local guide will lead you through the vibrant heart of Naples, combining cultural discovery with indulgent street food tastings. 

With flexible pacing, personalized attention, and stops tailored to your curiosity, this is the most immersive way to experience the real Naples — through its sights, stories, and flavors.`,
            highlight: "Naples Street Food Tour",
            image: italy6
        }, {
            day: 7,
            title: "Day 7: Departure",
            desc: `Enjoy morning breakfast and hotel check-out, followed by a private transfer to Naples Airport. Carry home unforgettable memories of Italy.`,
            highlight: "Airport Transfer & Farewell",
            image: italy7
        }
    ],
    inclusions: [
        "3 / 4 star accommodation in Amalfi / Atrani/ Praino/ positano / nearby areas",
        "Daily breakfast at hotel",
        "Private Capri boat excursion with swimming stops in the Mediterranean",
        "Guided day trip to Pompeii & Herculaneum",
        "Entry tickets to Pompeii & Herculaneum",
        "Naples city visit",
        "Naples street food experience",
        "Italian cooking class experience",
        "Welcome dinner with the group",
        "Group arrival and departure airport transfers",
        "All internal transfers mentioned in itinerary",
        "Professional local tour guides",
        "Wander XO trip host",
        "Curated group experiences"
    ],
    exclusions: [
        "International Airfare",
        "Visa [If required- we assist with supporting documentation to strengthen the case]",
        "City Tax [approx. 10 Eur per night per room - to be paid directly at the hotel]",
        "Porterage [porters maybe required for this itinerary]",
        "Anything not mentioned in the inclusions"
    ],
    sneakPeek: [
        highlight1,
        highlight2,
        highlight3,
        highlight4
    ],
    heroSlides: [
        {
            image: italyhero2,
        }
    ]
};

// --- SUB-COMPONENTS ---

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-logo">
                <span className="logo-icon">🍋</span>
                Amalfi with Amreen
            </div>
            <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
                <a href="#itinerary" onClick={() => setIsOpen(false)}>Itinerary</a>
                <a href="#details" onClick={() => setIsOpen(false)}>Inclusions</a>
                <a href="#booking" onClick={() => setIsOpen(false)}>Book Now</a>
            </div>
            <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
                {isOpen ? '✕' : '☰'}
            </button>
        </nav>
    );
}

function Hero() {
    const slides = TOUR_DATA.heroSlides;
    return (
        <div id="hero" className="hero-section">
            <div
                className="hero-slide active"
                style={{ backgroundImage: `url(${slides[0].image})` }}
            />
            <div className="hero-overlay">
                <div className="hero-content">
                    <div className="hero-text-side">
                    </div>
                    <div className="hero-buttons">
                        <a href="https://buy.stripe.com/6oU14mcln5mjgVA9LMcs82b" className="btn btn-primary">Reserve your spot</a>
                        <a href="#itinerary" className="btn btn-secondary">View Itinerary</a>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Pricing() {
    return (
        <section className="pricing-section">
            <h1 style={{ textAlign: "center", marginBottom: "50px" }}>Amalfi Coast with Amreen <br />1st May - 7th May 2026</h1>
            <div className="pricing-container">
                <div className="pricing-card early-bird">
                    <div className="pricing-badge">Early Bird</div>
                    <div className="pricing-label">Trip Price</div>
                    <div className="pricing-amount">$2399</div>
                    <div className="pricing-unit">Per Person</div>
                    <div className="pricing-validity">Limited Seats!</div>
                </div>

                <div className="pricing-card regular">
                    <div className="pricing-label">Regular Price</div>
                    <div className="pricing-amount">$2499</div>
                    <div className="pricing-unit">Per Person (Double Occupancy)</div>
                </div>

                <div className="pricing-card upgrade">
                    <div className="pricing-label">Single Occupancy</div>
                    <div className="pricing-amount">$3199</div>
                    <div className="pricing-unit">Per Person</div>
                </div>

                <div className="pricing-card deposit">
                    <div className="pricing-label">Deposit Amount</div>
                    <div className="pricing-amount">$500</div>
                    <div className="pricing-unit">Per Person</div>
                </div>
            </div>
        </section>
    );
}

function SneakPeek() {
    return (
        <section id="gallery" className="sneak-peek-section">
            <h2 className="section-title">Tour Highlights</h2>
            <div className="sneak-peek-grid">
                {TOUR_DATA.sneakPeek.map((img, index) => (
                    <div key={index} className="sneak-peek-card">
                        <img src={img} alt={`Highlight ${index + 1}`} loading="lazy" />
                    </div>
                ))}
            </div>
        </section>
    );
}

function ItineraryCard({ day, title, desc, highlight, image, index }) {
    return (
        <div className={`itinerary-card ${index % 2 === 1 ? 'reverse' : ''}`}>
            <div className="itinerary-content">
                <h3>{title}</h3>
                <p className="itinerary-desc" style={{ whiteSpace: 'pre-line' }}>{desc}</p>
                {highlight && (
                    <div className="itinerary-highlights" style={{ marginTop: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', color: 'var(--secondary)', fontWeight: 800 }}>Highlights</h4>
                        <ul style={{ listStyleType: 'none', margin: 0, paddingLeft: 0 }}>
                            {highlight.split('\n').filter(Boolean).map((item, i) => (
                                <li key={i} style={{ position: 'relative', marginBottom: '0.6rem', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                                    <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>•</span>
                                    {item.trim()}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            <div className="itinerary-image">
                <img src={image} alt={title} loading="lazy" />
                <span className="day-badge">Day {day}</span>
            </div>
        </div>
    );
}

function Itinerary() {
    return (
        <section id="itinerary" className="itinerary-section">
            <h2 className="section-title">Day-by-Day Itinerary</h2>
            <div className="itinerary-container">
                {TOUR_DATA.days.map((dayData, index) => (
                    <ItineraryCard key={dayData.day} {...dayData} index={index} />
                ))}
            </div>
        </section>
    );
}

function InclusionsExclusions() {
    return (
        <section id="details" className="details-section">
            <h2 className="section-title">What's Included</h2>
            <div className="details-grid">
                <div className="details-card inclusions">
                    <h3>Inclusions</h3>
                    <ul>
                        {TOUR_DATA.inclusions.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
                <div className="details-card exclusions">
                    <h3>Exclusions</h3>
                    <ul>
                        {TOUR_DATA.exclusions.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="important-note">
                <strong>💡 Note:</strong>
                Standard check-in time is 15:00 hrs.
            </div>
        </section>
    );
}

function Booking() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [season, setSeason] = useState("");
    const [issubmitted, setIsSubmitted] = useState(false);
    const [phone, setPhone] = useState("");

    const isValidName = (v) => /^[A-Za-z\s]{2,}$/.test(v);
    const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    const PACKAGE_NAME = "Amalfi Coast with Amreen";
    const SOURCE_PAGE = "amalfi-coast-page";

    const handleSubmit = async () => {
        if (!isValidName(name) || !isValidEmail(email)) {
            alert("❌ Please enter valid name and email.");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("season", season);
            formData.append("package", PACKAGE_NAME);
            formData.append("sourcePage", SOURCE_PAGE);

            const res = await fetch(
                "https://script.google.com/macros/s/AKfycbxl1c_9nn47SjW_o3NvDPv5bfjof7j6G_kJvgo1qFvROewGLQMAGcnLMtTtxOHEhy7f/exec",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const result = await res.json();

            if (result.success) {
                setIsSubmitted(true);
                setName("");
                setEmail("");
                setSeason("");
                setPhone("");
                setTimeout(() => setIsSubmitted(false), 3000);
            } else {
                alert("❌ Failed to send request.");
            }
        } catch {
            alert("❌ Network error. Try again later.");
        }
    };

    const handleCalendly = () => {
        window.location.href = "https://calendly.com/wanderxo/wander-xo-group-trip-inquiry?month=2026-05";
    };

    return (
        <section id="booking" className="booking-section">
            <div className="booking-section-container">
                <div className="booking-container">
                    <h2>Have a Question?</h2>
                    <p>Book your spot for the Amalfi Coast with Amreen 2026. Limited availability!</p>
                    <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="tel"
                            placeholder="+91 | Phone Number"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                            <input
                            type="text"
                            placeholder="Message"
                            required
                            value={season}
                            onChange={(e) => setSeason(e.target.value)}
                        />
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleSubmit}
                            disabled={issubmitted}
                        >
                            {issubmitted ? "Request Sent" : "Request Booking"}
                        </button>
                    </form>
                </div>
                <div className="booking-container call-container">
                    <h2>Schedule a Call</h2>
                    <p>Want to know more about the Amalfi tour? Schedule a 1:1 call with us.</p>
                    <button type="button" className="btn btn-secondary" onClick={handleCalendly} style={{ marginTop: '1.5rem', width: '100%', padding: '1rem' }}>
                        Book a call on Calendly
                    </button>
                </div>
            </div>
        </section>
    );
}

export function AmalfiCoastWithAmreen() {
    return (
        <div className="amalfi-page">
            <Navbar />
            <main>
                <Hero />
                <Pricing />
                <SneakPeek />
                <Itinerary />
                <InclusionsExclusions />
                <GeneralFAQ tripFaqs={AMALFI_FAQS} />
                <Booking />
            </main>
        </div>
    );
}

export default AmalfiCoastWithAmreen;
