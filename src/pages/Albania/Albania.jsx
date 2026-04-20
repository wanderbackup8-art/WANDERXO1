import React, { useState, useEffect } from 'react';
import './Albania.css';
import GeneralFAQ from "../../components/GeneralFAQ/GeneralFAQ";
import { ALBANIA_FAQS } from "../../data/TripSpecificFaqConstants";

import albaniaDay1 from "../../assets/images/Albania day 1.jpeg";
import albaniaDay2 from "../../assets/images/Albania day 2.jpeg";
import albaniaDay3 from "../../assets/images/Albania day 3.jpeg";
import albaniaDay4 from "../../assets/images/Albania day 4.jpeg";
import albaniaDay5 from "../../assets/images/Albania day 5.jpeg";
import albaniaDay6 from "../../assets/images/Albania day 6.jpeg";
import albaniaDay7 from "../../assets/images/Albania day 7.jpeg";
import albaniaDay8 from "../../assets/images/Albania day 8.jpeg";
import albaniaCover from "../../assets/images/Albania cover.jpeg";
import albaniaHighlight1 from "../../assets/images/Albania Highlights 1.jpeg";
import albaniaHighlight2 from "../../assets/images/Albania Highlights 2.jpeg";
import albaniaHighlight3 from "../../assets/images/Albania Highlights 3.jpeg";
import albaniaHighlight4 from "../../assets/images/Albania Highlights 4.jpeg";


// --- DATA CONSTANTS ---
const TOUR_DATA = {
    title: "Albania with Jasmine",
    days: [
        {
            day: 1,
            title: "Day 1: Arrival in Albania → Dhermi Escape",
            desc: `Your Albanian Riviera story begins as you land in Tirana.
Meet your host and group before heading on a scenic coastal transfer to Dhermi, where turquoise waters and dramatic cliffs set the tone for the week.

After check-in at Zoe Hora Hotel, unwind, freshen up, and soak in your first Riviera sunset.

In the evening, join the group for a welcome dinner — cocktails, laughter, and the start of new friendships by the sea.`,
            highlight: "Airport pickup & private transfer to Dhermi\nHotel check-in at Zoe Hora\nWelcome dinner with the group",
            image: albaniaDay1
        }, {
            day: 2,
            title: "Day 2: Private Boat Day — Riviera from the Water",
            desc: `Today is all about discovering the Albanian Riviera the best way possible — by boat.

Sail across hidden bays, swim in crystal-clear waters, and stop at secluded beaches only accessible by sea. Expect music, sunshine, and those dreamy Wander XO boat moments.`,
            highlight: "Private group boat experience\nSwim stops in hidden coves\nMusic, sunbathing & coastal views",
            image: albaniaDay2
        }, {
            day: 3,
            title: "Day 3: Beach Club Bliss",
            desc: `Slow mornings and sun-drenched afternoons — today you’ll head to one of the Riviera’s iconic beach clubs with round-trip transfers included.

Think daybeds, curated cocktails, beachside beats, and effortless glam energy.`,
            highlight: "Beach club day experience\nReserved lounging & chill time\nTransfers to & from the venue",
            image: albaniaDay3
        }, {
            day: 4,
            title: "Day 4: Inter-Hotel Transfer + Free Riviera Day",
            desc: `After breakfast, check out and enjoy a scenic inter-hotel transfer as you continue exploring the Albanian coastline.

The rest of the day is yours — wander charming seaside streets, café hop, relax at the beach, or capture sunset views with your new travel besties.`,
            highlight: "Hotel checkout & transfer\nFree time to explore, relax or shop\nSunset & dinner at leisure",
            image: albaniaDay4
        }, {
            day: 5,
            title: "Day 5: Principote Beach Club Experience",
            desc: `Get ready for one of the trip highlights — a stylish day at Principote Beach Club.

From luxe aesthetics to curated music and stunning waterfront views, this is where Riviera glamour meets carefree summer energy.`,
            highlight: "Beach club day at Principote\nPool & beachfront lounging\nMusic, cocktails & golden hour vibes",
            image: albaniaDay5
        }, {
            day: 6,
            title: "Day 6: Your Day, Your Riviera",
            desc: `No alarms, no plans — just freedom.
Sleep in, explore nearby beaches, enjoy a spa session, go souvenir shopping, or simply relive your favourite moments from the trip.

This is your day to experience Albania your way.`,
            highlight: "Completely free day\nOptional exploring, shopping or relaxation\nPerfect content & sunset day",
            image: albaniaDay6
        }, {
            day: 7,
            title: "Day 7: Farewell Dinner & Last Night Magic",
            desc: `Your final full day leads into a special farewell dinner with the group.

Share stories, toast to friendships, and celebrate a week of sunshine, beach clubs, and unforgettable memories along the Albanian Riviera.`,
            highlight: "Relaxed day at leisure\nFarewell dinner celebration\nFinal night with the group",
            image: albaniaDay7
        }, {
            day: 8,
            title: "Day 8: Departure Day",
            desc: `After breakfast, it’s time to say goodbye to the Riviera.
Enjoy a comfortable transfer back to Tirana Airport for your onward journey — leaving with glowing tans, new friendships, and memories that feel like summer forever.`,
            highlight: "Hotel checkout\nTransfer to Tirana Airport\nTrip ends with unforgettable memories",
            image: albaniaDay8
        }
    ],
    inclusions: [
        "7 nights stay in boutique / luxury seaside hotels (double occupancy). Single occupancy available on request at higher price.",
        "Group Airport transfers from Tirana Airport on arrival & departure",
        "Inter-hotel transfer along the Albanian Riviera",
        "All scheduled transfers for activities & beach club days",
        "Welcome dinner with the group",
        "Farewell dinner with the group",
        "Everyday breakfast",
        "Private boat day along the Albanian Riviera with swim stops",
        "Beach club day experience with round-trip transfers",
        "Entry & experience at Principote Beach Club",
        "Curated group experiences as per itinerary",
        "Trip hosted by Jasmine + Wander XO team",
        "Pre-trip planning & concierge support",
        "Group coordination & reservations for experiences",
        "Carefully curated itinerary balancing luxury, social time & free time",
    ],
    exclusions: [
        "International flights, Visa fees (if applicable) and travel insurance",
        "Personal expenses such as shopping, spa, mini bar, laundry, room service, etc.",
        "Tips, porterage, and driver/guide gratuities",
        "Any item not specifically mentioned under Inclusions"
    ],
    sneakPeek: [
        albaniaHighlight1, albaniaHighlight2, albaniaHighlight3, albaniaHighlight4
    ],
    heroSlides: [
        {
            image: albaniaCover,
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
                <span className="logo-icon">🌸</span>
                Albania with Jasmine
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
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = TOUR_DATA.heroSlides;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <div id="hero" className="hero-section">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                />
            ))}
            <div className="hero-overlay">
                <h1 className="hero-title">{slides[currentSlide].title}</h1>
                <p className="hero-subtitle">{slides[currentSlide].subtitle}</p>
                <div className="hero-buttons">
                    <a href="https://buy.stripe.com/eVqcN47139CzfRw1fgcs827" className="btn btn-primary">Reserve your spot</a>
                    <a href="#itinerary" className="btn btn-secondary">View Itinerary</a>
                </div>
            </div>
        </div>
    );
}

function Pricing() {
    return (
        <section className="pricing-section">
            <h1 style={{ textAlign: "center", marginBottom: "50px" }}>Albania with Jasmine <br />1st June - 8th June 2026</h1>
            <div className="pricing-container">
                <div className="pricing-card early-bird">
                    <div className="pricing-badge">Early Bird</div>
                    <div className="pricing-label">Trip Price</div>
                    <div className="pricing-amount">$2398</div>
                    <div className="pricing-unit">Per Person</div>
                    <div className="pricing-validity">Last 2 Seats available</div>
                </div>

                <div className="pricing-card regular">
                    <div className="pricing-label">Regular Bird Price</div>
                    <div className="pricing-amount">$2498</div>
                    <div className="pricing-unit">Per Person</div>
                    {/* <div className="pricing-validity">If booked after 15 March</div> */}
                </div>

                <div className="pricing-card upgrade">
                    <div className="pricing-label"> Single Occupancy</div>
                    <div className="pricing-amount">$3898</div>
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

    const PACKAGE_NAME = "Albania with Jasmine";
    const SOURCE_PAGE = "albania-page";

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
        window.location.href = "https://calendly.com/wanderxo/wander-xo-group-trip-inquiry?month=2026-06";
    };

    return (
        <section id="booking" className="booking-section">
            <div className="booking-section-container">
                <div className="booking-container">
                    <h2>Have a Question?</h2>
                    <p>Book your spot for the Albania with Jasmine 2026. Limited availability!</p>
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
                    <p>Want to know more about the Albania tour? Schedule a 1:1 call with us.</p>
                    <button type="button" className="btn btn-secondary" onClick={handleCalendly} style={{ marginTop: '1.5rem', width: '100%', padding: '1rem' }}>
                        Book a call on Calendly
                    </button>
                </div>
            </div>
        </section>
    );
}

export function Albania() {
    return (
        <main>
            <Hero />
            <Pricing />
            <SneakPeek />
            <Itinerary />
            <InclusionsExclusions />
            <GeneralFAQ tripFaqs={ALBANIA_FAQS} />
            <Booking />

        </main>
    );
}
