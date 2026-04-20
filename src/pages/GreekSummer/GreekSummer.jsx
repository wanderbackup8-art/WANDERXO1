import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import GeneralFAQ from '../../components/GeneralFAQ/GeneralFAQ';
import { GREECE_FAQS } from "../../data/TripSpecificFaqConstants";
import './GreekSummer.css';

import greeceDay1 from "../../assets/images/greece_day1.jpg";
import greeceDay2 from "../../assets/images/greece_day2.jpg";
import greeceDay3 from "../../assets/images/greece_day3.jpg";
import greeceDay4 from "../../assets/images/greece_day4.jpg";
import greeceDay5 from "../../assets/images/greece_day5.jpg";
import greeceDay6 from "../../assets/images/greece_day6.png";
import greeceDay7 from "../../assets/images/greece_day7.jpg";
import greeceHero1 from "../../assets/images/greece_hero_1.png";
import greeceHero2 from "../../assets/images/greece_hero_2.png";

// --- DATA CONSTANTS ---
const TOUR_DATA = {
    title: "Greek Summer: 7 Days of Island Hopping & Ancient History",
    days: [
        {
            day: 1,
            title: "Day 1 – Welcome to Athens",
            desc: `Your Greek adventure begins as you arrive in historic Athens. Upon landing, you’ll be greeted with seamless arrival transfers arranged by Wander XO, ensuring a smooth and comfortable journey to your hotel.

After check-in and some time to settle in, meet your fellow travelers for a warm welcome dinner. It’s the perfect evening to connect with the group, soak in the local atmosphere, and kick off the trip in true Greek style.

Overnight: Athens
Please note that the standard check in time is 15:00 hours and early check in subject to availability & at an additional expense, which is to be paid directly at the hotel.`,
            highlight: "Welcome Dinner & Athens Arrival",
            image: greeceDay1
        }, {
            day: 2,
            title: "Day 2 – Around Athens: Culture & Nightlife",
            desc: `Dive into the heart of ancient Greece with a guided sightseeing tour of Athens. Explore the iconic Acropolis and Parthenon with a licensed guide, complete with entrance tickets.

Enjoy a scenic drive through the city, passing by landmarks such as the Temple of Olympian Zeus, Panathenaic Stadium, The Academy of Athens, and the University of Athens.

In the evening, you can choose to join an optional bar hopping experience with the group to discover Athens’ vibrant nightlife scene. (Pre-booking required – USD 55)

Overnight: Athens`,
            highlight: "Acropolis Tour & Optional Nightlife",
            image: greeceDay2
        }, {
            day: 3,
            title: "Day 3 – Athens to Santorini: Ferry & Oia Sunsets",
            desc: `After breakfast, it’s time to island-hop! Board a scenic ferry from Athens to the breathtaking island of Santorini. All ferry arrival and departure transfers are pre-arranged by Wander XO for a hassle-free experience.

Upon arrival, get ready for a magical evening exploring Santorini:
Evening Experience (Included):
• Private coach service for the group
• Exploration of charming Fira town
• Scenic caldera viewpoint stops
• Transfers to Oia for the world-famous Santorini sunset
• Comfortable return transfers to the hotel
• Professional driver and full trip host coordination

Overnight: Santorini`,
            highlight: "Ferry to Santorini & Oia Sunset",
            image: greeceDay3
        }, {
            day: 4,
            title: "Day 4 – Sunset Catamaran Experience",
            desc: `Today is all about experiencing Santorini from the sea. Set sail on a stunning half-day catamaran cruise around the caldera. Swim and snorkel in crystal-clear waters, pass by Red Beach, White Beach, Mesa Beach, and sail close to the volcanic coastline.

With multiple photo stops and incredible views throughout, this day is designed to give you a true taste of the island’s beauty and charm.

Overnight: Santorini`,
            highlight: "Caldera Catamaran Cruise",
            image: greeceDay4
        }, {
            day: 5,
            title: "Day 5 – Santorini to Mykonos & Little Venice Walks",
            desc: `Say goodbye to Santorini and hop on a ferry to the party capital of Greece – Mykonos! All ferry transfers at both islands are once again arranged by Wander XO for complete convenience.

Upon arrival, enjoy a relaxed guided walking orientation through Little Venice and Mykonos Town to get familiar with the island’s charm.

Mykonos is legendary for its nightlife, and with our easygoing schedule featuring late-morning starts, you’ll have plenty of time to enjoy both the vibrant evenings and the planned daytime experiences.

Overnight: Mykonos`,
            highlight: "Mykonos Orientation & Little Venice",
            image: greeceDay5
        }, {
            day: 6,
            title: "Day 6 – Beach Club Day or Day Trip to Naxos",
            desc: `Exclusive group reservations for cabanas and sunbeds
Pre-arranged credit for food and beverages
Relax by the beach, enjoy great music, delicious drinks, and soak in the glamorous Mykonos vibe.

OR

Opt for a day trip to Naxos Island

In the evening, reunite with the group for a special farewell dinner the perfect way to celebrate an unforgettable journey together.

Overnight in Mykonos`,
            highlight: "Beach Club/Naxos & Farewell Dinner",
            image: greeceDay6
        }, {
            day: 7,
            title: "Day 7 – Departure & Airport Transfers",
            desc: `Transfer to the airport- transfer arranged by Wander XO`,
            highlight: "Airport Transfer & Departure",
            image: greeceDay7
        }
    ],
    inclusions: [
        "6 nights’ accommodation in carefully selected 4 star hotels",
        "Daily breakfast at hotels (as per hotel policy)",
        "Arrival airport transfer in Athens on Day 1",
        "Athens to Santorini ferry ticket",
        "Santorini to Mykonos ferry ticket",
        "All ferry port transfers in Athens, Santorini, and Mykonos",
        "Departure transfer to Mykonos International Airport",
        "Private coach transfers for scheduled group activities",
        "Guided Athens city tour with a licensed local guide",
        "Entrance tickets to Acropolis & Parthenon",
        "Panoramic Athens sightseeing drive covering major landmarks",
        "Private coach for Santorini evening exploration on arrival day",
        "Fira town orientation and caldera viewpoint stops",
        "Round-trip transfers to Oia for the famous Santorini sunset",
        "Half-day Santorini catamaran cruise with swimming and snorkeling stops",
        "Scenic sailing past Red Beach, White Beach, and volcanic coastline",
        "Guided walking orientation of Mykonos Town and Little Venice",
        "Exclusive beach club experience in Mykonos with reserved cabanas/sunbeds",
        "Pre-arranged credit for food and beverages at the beach club",
        "Special group farewell dinner in Mykonos",
        "Dedicated Wander XO trip host throughout the journey",
        "On-ground assistance, coordination, and curated group experiences"
    ],
    exclusions: [
        "International airfare to and from Greece",
        "Visa Fee",
        "Travel insurance (mandatory)",
        "Meals other than those mentioned in the itinerary",
        "Optional activities and excursions (e.g., Naxos day trip, bar hopping, additional tours)",
        "Early check-in or late check-out at hotels",
        "Personal expenses such as shopping, additional food and drinks, tips, and gratuities",
        "Porterage at airports, hotels, and ferry ports",
        "City taxes or tourism taxes (applicable, payable directly at hotels)",
        "Anything not specifically mentioned under “Inclusions”"
    ],
    sneakPeek: [
        greeceDay1, greeceDay2, greeceDay3, greeceDay4
    ],
    heroSlides: [
        {
            image: greeceHero1,
            // title: "Welcome to Greece",
            // subtitle: "Experience the magic of the Mediterranean"
        },
        {
            image: greeceHero2,
            // title: "Santorini Sunsets",
            // subtitle: "Witness the world's most famous sunset in Oia"
        },
        {
            image: greeceDay5,
            // title: "Mykonos Vibes",
            // subtitle: "Explore the vibrant nightlife and beautiful beaches"
        },
        {
            image: greeceDay1,
            // title: "Ancient Athens",
            // subtitle: "Walk through history in the cradle of civilization"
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
                Greek Summer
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

function Hero({ isPrivate }) {
    const navigate = useNavigate();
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
                    {isPrivate ? (
                        <button onClick={() => navigate('/plan-your-trip')} className="btn btn-primary">Customise your trip</button>
                    ) : (
                        <a href="https://buy.stripe.com/9B6eVc1GJ8yvdJof66cs821" className="btn btn-primary">Reserve your spot</a>
                    )}
                    <a href="#itinerary" className="btn btn-secondary">View Itinerary</a>
                </div>
            </div>
        </div>
    );
}

function Pricing() {
    return (
        <section className="pricing-section">
            <h1 style={{ textAlign: "center", marginBottom: "50px" }}>Greek Summer <br />19th June - 25th June 2026</h1>
            <div className="pricing-container">
                <div className="pricing-card early-bird">
                    <div className="pricing-badge">Early Bird</div>
                    <div className="pricing-label">Double Occupancy</div>
                    <div className="pricing-amount">$2599</div>
                    <div className="pricing-unit">Per Person</div>
                    <div className="pricing-validity">Only 5 Seats at this price!</div>
                </div>

                <div className="pricing-card regular">
                    <div className="pricing-label">Regular Price</div>
                    <div className="pricing-amount">$2699</div>
                    <div className="pricing-unit">Per Person</div>
                </div>

                <div className="pricing-card upgrade">
                    <div className="pricing-label"> Single Occupancy</div>
                    <div className="pricing-amount">$3190</div>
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
                <div className="itinerary-highlight">
                    <span className="icon">✨</span>
                    {highlight}
                </div>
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
            <h2 className="section-title">Island Hopping Itinerary</h2>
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
                Standard check-in time is 15:00 hrs. Local ferry schedules may vary.
            </div>
        </section>
    );
}

function Booking() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [season, setSeason] = useState("");
    const [phone, setPhone] = useState("");
    const [issubmitted, setIsSubmitted] = useState(false);

    const isValidName = (v) => /^[A-Za-z\s]{2,}$/.test(v);
    const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    const PACKAGE_NAME = "Greek Summer 19th - 25th June 2026";
    const SOURCE_PAGE = "greek-summer-Page";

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
                    <p>Book your spot for the Greek Summer 2026. Limited availability!</p>
                    <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                         <input
                            type="text"
                            placeholder="Message "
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
                    <p>Want to know more about the Greek Islands? Schedule a 1:1 call with us.</p>
                    <button type="button" className="btn btn-secondary" onClick={handleCalendly} style={{ marginTop: '1.5rem', width: '100%', padding: '1rem' }}>
                        Book a call on Calendly
                    </button>
                </div>
            </div>
        </section>
    );
}

export function GreekSummer() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const isPrivate = queryParams.get('type') === 'private';

    return (
        <main>
            <Hero isPrivate={isPrivate} />
            {!isPrivate && <Pricing />}
            <SneakPeek />
            <Itinerary />
            <InclusionsExclusions />
            <GeneralFAQ tripFaqs={GREECE_FAQS} />
            <Booking />

        </main>
    );
}
