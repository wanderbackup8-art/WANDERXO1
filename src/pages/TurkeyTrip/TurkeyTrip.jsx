import React, { useState, useEffect } from 'react';
import GeneralFAQ from '../../components/GeneralFAQ/GeneralFAQ';
import './TurkeyTrip.css';

// Import local images
import heroImg from "../../assets/images/intro.turkey.png";
import peek1 from "../../assets/images/turkey highlight 1.png";
import peek2 from "../../assets/images/turkey highlight 2.png";
import peek3 from "../../assets/images/turkey highlight 3.png";
import peek4 from "../../assets/images/turkey highlight 4.png";
import day1Img from "../../assets/images/turkey day 1.png";
import day2Img from "../../assets/images/turkey day 2.png";
import day3Img from "../../assets/images/turkey day 3.png";
import day4Img from "../../assets/images/turkey day 4.png";
import day5Img from "../../assets/images/turkey day 5.png";
import day6Img from "../../assets/images/turkey day 6.png";
import day7Img from "../../assets/images/turkey day 7.png";
import day8Img from "../../assets/images/turkey day 8.png";
import day9Img from "../../assets/images/turkey day 9.png";
import day10Img from "../../assets/images/turkey day 10.png";

// --- DATA CONSTANTS ---
const TOUR_DATA = {
    title: "ISTANBUL CAPPADOCIA ANTALYA",
    travel_date: "13-22nd August 2026",
    days: [
        {
            day: 1,
            title: "Day 1: 14 August - Merhaba İstanbul",
            desc: `Welcome to Istanbul — a city that effortlessly blends Europe and Asia, history and modernity.\n\nUpon arrival at Istanbul Airport (IST), you will be transferred to your hotel with a group transfer scheduled at 2:00 PM. If you arrive earlier, you may choose to wait for the group or arrange a private transfer for a more seamless arrival.\n\nAs the sun sets, step into your first Turkish experience — a Bosphorus dinner cruise. Sail between two continents as the skyline glows around you. Enjoy a traditional Turkish dinner paired with live performances, setting the tone for the journey ahead.`,
            image: day1Img
        },
        {
            day: 2,
            title: "Day 2: 15 August - Istanbul Highlights",
            desc: `Begin at the historic Hippodrome of Constantinople, once the center of Byzantine life, where echoes of chariot races and imperial ceremonies still linger.\n\nStep into the breathtaking Blue Mosque, known for its cascading domes and intricate blue tiles that create a serene, almost hypnotic atmosphere.\n\nContinue to the opulent Topkapi Palace, where Ottoman sultans once ruled. Wander through courtyards and chambers that house centuries of history and priceless treasures. (If closed, explore the atmospheric Nakkas Cistern instead.)\n\nThen enter the magnificent Hagia Sophia, where art, architecture, and spirituality merge under one iconic dome.\n\nEnd your day at the vibrant Grand Bazaar, a maze of shops where colors, textures, and aromas create an unforgettable sensory experience.\n\nAll entrance included.`,
            image: day2Img
        },
        {
            day: 3,
            title: "Day 3: 16 August - Fener & Balat + Coffee Experience",
            desc: `Discover a more artistic side of Istanbul as you walk through the colorful streets of Fener and Balat, known for their charming houses and rich cultural history.\n\nLater, immerse yourself in a Turkish coffee experience, learning its brewing techniques and cultural significance.\n\nThe evening is free for you to relax, explore, or indulge in a traditional hammam.`,
            image: day3Img
        },
        {
            day: 4,
            title: "Day 4: 17 August — Istanbul to Cappadocia",
            desc: `Fly early to Cappadocia, where landscapes feel almost unreal.\n\nAfter breakfast on arrival, begin exploring with the Red Tour, visiting Pasabag’s fairy chimneys, the cave dwellings of Zelve Open Air Museum, and the craft town of Avanos, where local traditions come to life.\n\nNote : Check in time is 15:00\nWe will arrive early and have breakfast in Cappadocia [Included]. Post dropping luggage at hotel and a brief break- we will start with the tour.`,
            image: day4Img
        },
        {
            day: 5,
            title: "Day 5: 18 August - Cappadocia Balloon & Green Tour",
            desc: `Start your day with an optional hot air balloon ride at sunrise, watching Cappadocia transform under soft morning light.\n\nAfter breakfast, continue with the Green Tour, exploring the underground city of Derinkuyu, walking through the scenic Ihlara Valley, and ending with panoramic views at Pigeon Valley.`,
            image: day5Img
        },
        {
            day: 6,
            title: "Day 6: 19 August — Cappadocia to Antalya",
            desc: `Fly to Antalya, where the atmosphere shifts to a relaxed coastal vibe. After check-in, the rest of the day is yours to unwind — whether by the beach, at a café, or simply enjoying the Mediterranean air.`,
            image: day6Img
        },
        {
            day: 7,
            title: "Day 7: 20 August — Pamukkale Day Trip",
            desc: `Travel to Pamukkale, famous for its striking white terraces formed by mineral-rich thermal waters cascading down the hillside.\n\nWalk barefoot across these natural formations, surrounded by surreal, almost dreamlike views.\n\nYou’ll also explore the ancient ruins of Hierapolis, where grand columns, amphitheatres, and centuries of history come together in a truly unique setting.`,
            image: day7Img
        },
        {
            day: 8,
            title: "Day 8: 21 August - Suluada Island",
            desc: `Spend the day out at sea as you visit Suluada Island, often called the Maldives of Turkey for its crystal-clear turquoise waters.\n\nCruise along the coastline and stop at multiple bays, each offering pristine swimming spots and untouched beauty. With soft white shores and vibrant blue waters, this is easily one of the most relaxing and picturesque days of the trip.`,
            image: day8Img
        },
        {
            day: 9,
            title: "Day 9: 22 August - Antalya City Experience",
            desc: `Explore Antalya with a scenic cable car ride that offers sweeping panoramic views of the Mediterranean coastline and surrounding mountains.\n\nWander through Kaleiçi Old Town, where narrow streets, charming cafés, and historic architecture create a timeless atmosphere.\n\nVisit landmarks like Hadrian’s Gate and end the day at the Düden Waterfalls, where water dramatically cascades off cliffs into the sea.`,
            image: day9Img
        },
        {
            day: 10,
            title: "Day 10: 23 August — Departure",
            desc: `Fly from Antalya to Istanbul for your onward journey home. As your trip comes to an end, leave with a beautiful mix of memories — from cultural landmarks and surreal landscapes to sun-soaked coastal escapes.`,
            image: day10Img
        }
    ],
    inclusions: [
        "9 nights accommodation in handpicked 4 star hotels on double occupancy (Istanbul, Cappadocia & Antalya)",
        "Daily breakfast at hotels",
        "Airport transfers (arrival + departure)",
        "All internal flights (Istanbul → Cappadocia → Antalya → Istanbul)",
        "Bosphorus dinner cruise with live performances",
        "Full-day Istanbul highlights guided tour with entrances",
        "Fener & Balat walking tour",
        "Turkish coffee making experience",
        "Cappadocia Red Tour & Green Tour with entrances",
        "All sightseeing and intercity transfers as per itinerary",
        "Pamukkale day trip with transportation",
        "Suluada Island boutique boat tour with transfers",
        "Antalya city tour with cable car + waterfalls",
        "All entry tickets mentioned in the itinerary",
        "Professional English-speaking guides for tours",
        "Wander XO on-ground assistance",
        "Wander XO appointed tour leader"
    ],
    exclusions: [
        "International flights to/from Turkey",
        "Turkey visa fees & processing",
        "Travel insurance [Mandatory]",
        "Hot air balloon ride in Cappadocia (optional activity)",
        "Lunches, dinners (except Bosphorus cruise), and personal meals",
        "Personal expenses (shopping, spa, hammam, tips, minibar, etc.)",
        "Early check-in / late check-out at hotels",
        "Any optional activities not mentioned in inclusions",
        "Tips for guides, drivers & cruise staff",
        "Anything not explicitly mentioned under “Inclusions”"
    ],
    sneakPeek: [
        peek1,
        peek2,
        peek3,
        peek4
    ],
    heroSlides: [
        {
            image: heroImg,
        }
    ],
    pricing: [
        {
            note: "4 Seats Available",
            label: "EARLY BIRD",
            price: "$1699",
            title: "Double Occupancy",
            sub_text: "Per Person"
        },
        {
            note: "",
            label: "",
            price: "$2399",
            title: "Single Occupancy",
            sub_text: "Per Person"
        },
        {
            note: "",
            label: "",
            price: "$350",
            title: "Deposit",
            sub_text: "Per Person"
        }
    ],
    faqs: [
        {
            question: "Where do I have to fly in and fly out of?",
            answer: "You must arrive at Istanbul Airport (IST) on 14th August 2026. Our team will coordinate your airport group transfer at 2:00 PM.\n\nThe trip concludes on 23rd August 2026, with flight from Antalya back to Istanbul for your onward journey."
        },
        {
            question: "Who is this trip for?",
            answer: "This trip is designed for solo travelers, friends, and couples who want to experience the best of Turkey—from historic cities to surreal landscapes and turquoise waters."
        },
        {
            question: "What is the payment structure?",
            answer: "To secure your spot on the trip, a deposit is required. This amount includes a transaction fee. The remaining balance must be paid 60 days before the trip departure. We also offer flexible payment plans — you may choose to pay in monthly or weekly installments. Please connect with us to set up a plan that works best for you. Please note: Any payment gateway charges, bank transfer fees, or similar transaction-related costs will be charged separately and are to be borne by the client."
        },
        {
            question: "What is the cancellation policy?",
            answer: "Cancellation charges will apply as follows:\n\nMore than 60 days before departure:\nThe deposit will not be refunded; however, any additional amount paid will be refunded accordingly.\n\n60 to 46 days before departure:\n50% of the total trip cost will be charged as cancellation fees.\n\n45 days or less before departure:\n100% of the total trip cost will be charged, and no refund will be applicable."
        },
        {
            question: "Is travel insurance required?",
            answer: "Travel Insurance (Strongly Recommended)\nWe highly recommend purchasing comprehensive travel insurance that covers:\n- Trip cancellation\n- Medical emergencies\n- Travel disruptions\n- Personal liability"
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
                <span className="logo-icon">🇹🇷</span>
                Grand Turkey Experience
            </div>
            <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
                <a href="#itinerary" onClick={() => setIsOpen(false)}>Itinerary</a>
                <a href="#details" onClick={() => setIsOpen(false)}>Inclusions</a>
                <a href="#booking" onClick={() => setIsOpen(false)}>Book Now</a>
            </div>
            <button
                className="mobile-menu-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu">
                {isOpen ? '✕' : '☰'}
            </button>
        </nav>
    );
}

function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = TOUR_DATA.heroSlides;

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <>
            <div id="hero" className="hero-section">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    />
                ))}
                <div className="hero-overlay">
                    <div className="hero-buttons">
                        <button 
                            className="btn btn-primary" 
                            style={{ 
                                padding: "16px 34px", 
                                borderRadius: "50px", 
                                background: "#D23669", 
                                border: "none", 
                                color: "#fff" 
                            }}
                            onClick={() => window.open("https://buy.stripe.com/eVq4gyetv3ebfRw5vwcs82i", "_blank")}
                        >
                            Reserve your Spot
                        </button>
                        <a 
                            href="#itinerary" 
                            className="btn btn-secondary"
                            style={{ 
                                padding: "16px 34px", 
                                borderRadius: "50px", 
                                background: "transparent", 
                                border: "2px solid #fff", 
                                color: "#fff" 
                            }}
                        >
                            View Itinerary
                        </a>
                    </div>
                </div>
            </div>

            <section className="hero-info">
                <div className="container text-center">
                    <h1>{TOUR_DATA.title}</h1>
                    <p>{TOUR_DATA.travel_date}</p>
                </div>
            </section>
        </>
    );
}

function Pricing() {
    return (
        <section className="pricing-section">
            <div className="pricing-container">
                {TOUR_DATA.pricing.map((p, idx) => (
                    <div key={idx} className={`pricing-card ${p.label === "EARLY BIRD" ? "early-bird" : "regular"}`}>
                        {p.label && <div className="pricing-badge">{p.label}</div>}
                        <div className="pricing-label">{p.title}</div>
                        <div className="pricing-amount">{p.price}</div>
                        <div className="pricing-unit">{p.sub_text}</div>
                        {p.note && <div className="pricing-validity">{p.note}</div>}
                    </div>
                ))}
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

function ItineraryCard({ day, title, desc, image, index }) {
    return (
        <div className={`itinerary-card ${index % 2 === 1 ? 'reverse' : ''}`}>
            <div className="itinerary-content">
                <h3>{title}</h3>
                <p className="itinerary-desc" style={{ whiteSpace: 'pre-line' }}>{desc}</p>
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
                <strong>💡 Note:</strong> Standard check-in time is 15:00 hrs. Early check-in is subject to availability and payable directly at the hotel.
            </div>
        </section>
    );
}

function Booking() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [season, setSeason] = useState("");
    const [phone, setPhone] = useState("");

    const isValidName = (v) => /^[A-Za-z\s]{2,}$/.test(v);
    const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    const PACKAGE_NAME = "Grand Turkey Experience August 2026";
    const SOURCE_PAGE = "Turkey-Trip-Page";

    const [issubmitted, setIsSubmitted] = useState(false);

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
                { method: "POST", body: formData }
            );

            const result = await res.json();

            if (result.success) {
                setIsSubmitted(true);
                setName(""); setEmail(""); setSeason(""); setPhone("");
                setTimeout(() => setIsSubmitted(false), 3000);
            } else {
                alert("❌ Failed to send request.");
            }
        } catch {
            alert("❌ Network error. Try again later.");
        }
    };

    const handleCalendly = () => {
        window.location.href = "https://calendly.com/wanderxo/wander-xo-group-trip-inquiry?month=2026-08";
    };

    return (
        <section id="booking" className="booking-section">
            <div className="booking-section-container">
                <div className="booking-container">
                    <h2>Have a Question ?</h2>
                    <p>Book your spot for the Turkey Experience. Limited availability!</p>
                    <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Full Name" required value={name} onChange={(e) => setName(e.target.value)} />
                        <input type="email" placeholder="Email Address" required value={email} onChange={(e) => setEmail(e.target.value)} />
                        <input type="tel" placeholder="Phone Number" required value={phone} onChange={(e) => setPhone(e.target.value)} />
                        <input type="text" placeholder="Message " required value={season} onChange={(e) => setSeason(e.target.value)} />
                        <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={issubmitted}>
                            {issubmitted ? "Request Sent" : "Request Booking"}
                        </button>
                    </form>
                </div>
                <div className="booking-container call-container">
                    <h2>Schedule a Call with Calendly</h2>
                    <p>Not sure if this trip is for you? Schedule a 1:1 call with our travel experts.</p>
                    <button type="button" className="btn btn-secondary" onClick={handleCalendly} style={{ marginTop: '1.5rem', width: '100%', padding: '1rem' }}>
                        Book a call on Calendly
                    </button>
                </div>
            </div>
        </section>
    );
}

// --- MAIN BODY COMPONENT ---

export function TurkeyTrip() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main>
            <Hero />
            <Pricing />
            <SneakPeek />
            <Itinerary />
            <InclusionsExclusions />
            <GeneralFAQ tripFaqs={TOUR_DATA.faqs} />
            <Booking />
        </main>
    );
}

export default TurkeyTrip;
