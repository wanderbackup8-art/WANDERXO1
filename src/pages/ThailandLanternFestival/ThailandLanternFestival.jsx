import React, { useState, useEffect } from 'react';
import GeneralFAQ from '../../components/GeneralFAQ/GeneralFAQ';
import './ThailandLanternFestival.css';

// Import local images here to swap them out
import heroImg from "../../assets/images/thaintro.jpg";
import peek1 from "../../assets/images/thaihight1.png";
import peek2 from "../../assets/images/thaihight2.png";
import peek3 from "../../assets/images/thaihight3.png";
import peek4 from "../../assets/images/thaihight4.png";
import day1Img from "../../assets/images/thaiday1.png";
import day2Img from "../../assets/images/thaiday2.png";
import day3Img from "../../assets/images/thaiday3.png";
import day4Img from "../../assets/images/thaiday4.png";
import day5Img from "../../assets/images/thaiday5.png";
import day6Img from "../../assets/images/thaiday6.png";
import day7Img from "../../assets/images/thaiday7.png";

// --- DATA CONSTANTS ---
const TOUR_DATA = {
    title: "Thailand Lantern Festival",
    travel_date: "23rd-29th November, 2026",
    days: [
        {
            day: 1,
            title: "Day 1: Sawadeeka Chiang Mai",
            desc: `Arrive into Chiang Mai and ease into the experience with a relaxed yet social start.\nArrive anytime during the day\nArrive anytime- A private driver + car will be arranged to pick you up from the airport\nTransfer to hotel for check-in & freshen up\nTake the afternoon at your own pace — rest, explore nearby cafés, or simply unwind after travel\nEvening: Welcome Dinner at 7:00 PM\nMeet your group and kickstart the trip\nPlease ensure you arrive in Chiang Mai in time to join the welcome dinner at 7 PM`,
            image: day1Img
        },
        {
            day: 2,
            title: "Day 2: Yi Peng Lantern Festival & Loy Krathong",
            desc: `A relaxed morning followed by the main festival experience.\n\nPick up : 12 Noon [tentatively]\n• Transfer to the official lantern festival venue\nFestival experience includes:\n• Cultural performances\n• Traditional Thai dinner\n• Mass sky lantern release\n• Return transfer to hotel after the event\n\nDress Code:\nWe recommend wearing white for the evening, complementing the soft glow of the lanterns and creating a visually cohesive experience.`,
            image: day2Img
        },
        {
            day: 3,
            title: "Day 3: Chiang Mai Exploration + Grand Krathong Parade",
            desc: `The day is kept relaxed following the lantern festival.\n\nLate morning, head out for brunch at Lalita Cafe, known for its lush, waterfall-style setting. Return to the hotel for some downtime, with the option to explore Old Town cafés or shops in the afternoon.\n[Brunch + Transfers covered]\n\nIn the evening, head to Tha Phae Gate to experience the Grand Krathong Parade. The procession begins around 6:00–6:30 PM, with peak viewing between 7:30–9:30 PM. It is recommended to arrive by 5:30 PM. [One way transfers included]\n\nAfter the parade, return to the hotel or explore nearby night markets.`,
            image: day3Img
        },
        {
            day: 4,
            title: "Day 4: Chiang Mai to Phuket",
            desc: `The day begins with a transfer to the airport for your flight from Chiang Mai to Phuket on a prebooked flight by Wander XO. Upon arrival, you will be met and transferred to your hotel for check-in.\n\nThe afternoon is spent exploring Old Phuket Town, known for its pastel-colored buildings, cafés, and laid-back atmosphere. This is a good time to walk through the streets, stop at cafés, and take in the surroundings at a relaxed pace.\n\nBy evening, head to a nearby viewpoint for sunset, followed by dinner or a visit to the night market. The rest of the night is kept easy to settle into the new location.`,
            image: day4Img
        },
        {
            day: 5,
            title: "Day 5: Phi Phi Islands Day Trip",
            desc: `You will depart in the morning for a full-day speedboat excursion to the Phi Phi Islands. The day includes visits to key locations such as Maya Bay and Pileh Lagoon, along with time for swimming and snorkeling in clear waters.\n\nA local lunch is included during the excursion. The pace of the day is active but balanced with time to relax and enjoy the surroundings.\n\nYou return to Phuket by evening, after which the night is free for rest or a casual dinner.`,
            image: day5Img
        },
        {
            day: 6,
            title: "Day 6: Yona Beach Club",
            desc: `The morning is kept flexible with a later start. Around midday, you will head to YONA Beach Club, a floating beach club experience set on the water.\n\nThe day is spent at the club with access to the pool, lounge areas, music, and food and beverages available throughout. It is designed as a relaxed, social day with a mix of downtime and activity.\n\nBy evening, return to the hotel. The night is left open for dinner or rest.`,
            image: day6Img
        },
        {
            day: 7,
            title: "Day 7: Fly Back home",
            desc: `After breakfast, guests check out from the hotel and transfer back to Phuket International Airport for their onward journey.\n\nThe trip concludes with unforgettable memories.`,
            image: day7Img
        }
    ],
    inclusions: [
        "6 nights accommodation in a 4-star boutique hotels/villas in Chiang Mai & Phuket (double shared occupancy)",
        "Daily breakfast at the hotel/villa",
        "Private arrival and departure airport transfers.",
        "Welcome dinner on Day 1 with the group",
        "Lantern Festival tickets",
        "Brunch at Lalita Cafe",
        "Chiang Mai to Phuket Flights",
        "Grand Krathong Parade",
        "Chiang Mai to Phuket internal flight [7kg hand luggage +15 kg check in]",
        "Old Town Phuket tour with big buddha",
        "Yona Beach Club entrances with cover to spend on F&B",
        "Phi Phi island day trip",
        "Bilingual Wander XO Trip Host"
    ],
    exclusions: [
        "International Airfare",
        "Visa [if required]",
        "Anything not mentioned in the inclusions"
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
            note: "Last 4 seats available ",
            label: "EARLY BIRD",
            price: "$1899 ",
            title: "Double Occupancy",
            sub_text: "Per Person"
        },
        {
            note: "",
            label: "",
            price: "$1999",
            title: "Regular Price",
            sub_text: "Per Person"
        },
        {
            note: "",
            label: "",
            price: "$2849",
            title: "Single Occupancy ",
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
            answer: "You must arrive at Chiang Mai International Airport (CNX) on 23rd November 2026. Our team will coordinate your airport pickup and transfers based on your arrival time.\n\nThe trip concludes on 29th November 2026, with departure from Phuket International Airport (HKT).\n\nFeel free to book flights as per your preference; private airport transfers will be arranged for you. However, please ensure you arrive in time for the welcome dinner on Day 1 at 7 PM."
        },
        {
            question: "Who is this trip for?",
            answer: "This trip is designed for travelers who seek unique, luxury experiences. This trip is open to all travelers 18+."
        },
        {
            question: "What is the payment structure?",
            answer: "To secure your spot on the trip, a deposit of $350 per person is required. This amount includes a $15 transaction fee.\n\nThe remaining balance must be paid on or before 9th October 2026.\n\nWe also offer flexible payment plans — you may choose to pay in monthly or weekly installments. Please connect with us to set up a plan that works best for you.\n\nPlease note: Any payment gateway charges, bank transfer fees, or similar transaction-related costs will be charged separately and are to be borne by the client."
        },
        {
            question: "What is the cancellation policy?",
            answer: "Cancellation charges will apply as follows:\n\nMore than 60 days before departure\nThe deposit will not be refunded; however, any additional amount paid will be refunded accordingly\n60 to 46 days before departure\n50% of the total trip cost will be charged as cancellation fees\n45 days or less before departure\n100% of the total trip cost will be charged, and no refund will be applicable"
        },
        {
            question: "Is travel insurance required?",
            answer: "Travel Insurance (Strongly Recommended)\nWe highly recommend purchasing comprehensive travel insurance that covers:\nTrip cancellation\nMedical emergencies\nTravel disruptions\nPersonal liability"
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
                <span className="logo-icon">🏮</span>
                Thailand Lantern Festival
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
                            onClick={() => window.open("https://buy.stripe.com/28E6oG1GJ5mjdJo6zAcs82h", "_blank")}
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

function ItineraryCard({ day, title, desc, highlight, image, index }) {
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

    const PACKAGE_NAME = "Thailand Lantern Festival 2026";
    const SOURCE_PAGE = "Thailand-Lantern-Festival-Page";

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
        window.location.href = "https://calendly.com/wanderxo/wander-xo-group-trip-inquiry?month=2026-01";
    };

    return (
        <section id="booking" className="booking-section">
            <div className="booking-section-container">
                <div className="booking-container">
                    <h2>Have a Question ?</h2>
                    <p>Book your spot for the Lantern Festival. Limited availability!</p>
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

export function ThailandLanternFestival() {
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

export default ThailandLanternFestival;
