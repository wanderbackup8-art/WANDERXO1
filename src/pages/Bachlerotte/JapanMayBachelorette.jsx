import { Link } from "react-router-dom";
import GeneralFAQ from "../../components/GeneralFAQ/GeneralFAQ";
import { DEFAULT_TRIP_FAQS } from "../../data/TripSpecificFaqConstants";


import moodboard from "../../assets/images/moodboard.jpeg";
import japan1 from "../../assets/images/japan_day1.jpg";
import japan2 from "../../assets/images/japan_day2.jpg";
import japan3 from "../../assets/images/japan_day3.jpg";
import japan4 from "../../assets/images/japan_day4.jpg";
import japan5 from "../../assets/images/japan_day5.jpg";
import japan6 from "../../assets/images/japan_day6.jpg";
import japan7 from "../../assets/images/japan_day7.jpg";
import japan8 from "../../assets/images/japan_day8.jpg";
import japan9 from "../../assets/images/japan_day9.jpg";
import japan10 from "../../assets/images/japan_day10.jpg";

const JapanMayBachelorette = () => {

  const itineraryData = [
    {
      dayNumber: "Day 1",
      title: "Tokyo Arrival & Shibuya Sky",
      activity: "Arrival in Tokyo, transfer to the hotel. Day one is at leisure. We recommend doing Shibuya Sky on the day of arrival, if you would like to book it, please inform at the time of booking as the tickets get sold out one month in advance. This experience is complimentary for all travelers [only for the arrival date]. Please note that the standard check in time is 15:00 hours.",
      image: japan1,
      imageLeft: false,
    },
    {
      dayNumber: "Day 2",
      title: "Tokyo City Tour – Culture, Art & City Buzz",
      activity: "Start of your day with Asakusa Sensoji Temple, Walk through Nakamise Shopping Street, a vibrant stretch filled with traditional snacks, souvenirs, and yukata shops. Next, dive into a surreal, immersive art experience at TeamLab Planets. Wander barefoot through water-filled digital installations, infinity rooms, and floral dreamscapes. End the day at the world-famous Shibuya Crossing. Optional: Real-Life Go-Karting in Shibuya (IDP required).",
      image: japan2,
      imageLeft: true,
    },
    {
      dayNumber: "Day 3",
      title: "Mt. Fuji + Hakone Day Trip",
      activity: "Mt. Fuji Viewpoint Catch stunning views of Japan’s tallest peak from scenic spots like Oishi Park or the 5th Station. Hakone Ropeway Ride over volcanic valleys and steamy hot springs. Lake Ashi Cruise Sail across a serene lake with Mt. Fuji in the backdrop and traditional torii gates on the shore — pure peace and perfect photos.",
      image: japan3,
      imageLeft: false,
    },
    {
      dayNumber: "Day 4",
      title: "DisneySea OR Mario Kart",
      activity: "Spend the day your way with two unforgettable experiences: race through the neon streets of Tokyo in real go-karts dressed as your favourite Mario characters (valid licence + IDP required), or immerse yourself in the world’s only Tokyo DisneySea, a cinematic, adult-friendly Disney park with seven themed ports. Download the Disney app before entering to check wait times!",
      image: japan4,
      imageLeft: true,
    },
    {
      dayNumber: "Day 5",
      title: "Shinkansen to Kyoto",
      activity: "Bullet Train Ride Zip from Tokyo to Kyoto at 300 km/hr on the iconic Shinkansen. Kimono Makeover Get styled in a traditional kimono and explore Kyoto’s charming lanes. Tea Ceremony Join a serene matcha ritual with a tea master in a tatami room. Slow down, sip, and soak in centuries of Japanese tradition. Gion Walk + Geisha Spotting Wander Kyoto’s historic Gion district.",
      image: japan5,
      imageLeft: false,
    },
    {
      dayNumber: "Day 6",
      title: "Kyoto + Nara Highlights",
      activity: "Arashiyama Bamboo Grove Start your morning walking through the magical bamboo forest of Arashiyama. Fushimi Inari Taisha Shrine Next, visit Kyoto’s most iconic shrine, known for its thousands of bright red torii gates. Nara Deer Park In the afternoon, head to Nara, Japan’s ancient capital, where over 1,000 free-roaming deer await you! You can also admire Todai-ji Temple, home to a massive Great Buddha statue.",
      image: japan6,
      imageLeft: true,
    },
    {
      dayNumber: "Day 7",
      title: "Day Trip to Amanohashidate",
      activity: "Discover the natural charm of Amanohashidate, one of Japan’s most breathtaking scenic spots. Cruise through stunning views of the iconic sandbar and lush landscapes on a peaceful boat ride. Explore the timeless beauty of Miyama, a village known for its postcard-perfect thatched-roof houses.",
      image: japan7,
      imageLeft: false,
    },
    {
      dayNumber: "Day 8",
      title: "Free day for Universal Studios",
      activity: "Option 1: Universal Studios Japan (Osaka) spend the day at Universal Studios Japan — home to Super Nintendo World™. Option 2: Discover Kyoto or Osaka at Your Own Pace. Dive deeper into Kyoto with hidden shrines, cultural cafés, or hop over to Osaka to explore Shinsaibashi shopping street, Kuromon Market, or chill in a high-rise café in Umeda Sky Building.",
      image: japan8,
      imageLeft: true,
    },
    {
      dayNumber: "Day 9",
      title: "Osaka Highlights",
      activity: "Start your day designing your own cup noodle at this fun, interactive museum. Osaka Castle Explore one of Japan’s most iconic castles. HEP Five Ferris Wheel Ride above Osaka for stunning city views. Dotonbori & Shinsaibashi Wrap up the day in Osaka’s buzzing heart — neon lights, street food, and endless shopping.",
      image: japan9,
      imageLeft: false,
    },
    {
      dayNumber: "Day 10",
      title: "Sayonara Japan",
      activity: "Group airport transfers to Kansai International or Haneda for your flight home. Safe travels!",
      image: japan10,
      imageLeft: true,
    },
  ];

  return (
    <main>
      <style>{cssStyles}</style>

      {/* ── HERO ── */}
      <section className="hero bg-striped">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="pillar pillar-l" />
        <div className="pillar pillar-r" />
        <div className="sparkle s1">✦</div>
        <div className="sparkle s2">✦</div>
        <div className="sparkle s3">✦</div>
        <div className="sparkle s4">◆</div>
        <div className="sparkle s5">✦</div>

        <div className="hero-inner">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">✦ A Celebration To Remember ✦</span>
            <span className="eyebrow-line" />
          </div>

          <h1 className="hero-title">
            <span className="hero-word">Japan</span>
            <em className="hero-script">Bachelorette</em>
          </h1>

          <p className="hero-tagline">May 15th - 24th May 2026</p>

          <div className="hero-divider">
            <span className="div-dot" />
            <span className="div-line" />
            <span className="div-diamond">◆</span>
            <span className="div-line" />
            <span className="div-dot" />
          </div>

          <div className="hero-buttons">
            <Link to="/plan-your-trip" className="btn-outline">Customise my bachelorette</Link>
          </div>
        </div>
      </section>

      {/* ── MOODBOARD ── */}
      <section className="moodboard-section bg-striped">
        <div className="sec-intro">
          <p className="sec-label">✦ Our Vision ✦</p>
          <h2 className="script-heading">Moodboard</h2>
          <div className="sec-ornament"><span /><span className="orn-diamond">◆</span><span /></div>
        </div>
        <div className="moodboard-wrap">
          <div className="moodboard-frame">
            <img src={moodboard} alt="moodboard" className="mood-img" />
          </div>
        </div>
      </section>

      {/* ── ITINERARY HEADER ── */}
      <div className="itin-header bg-striped">
        <p className="sec-label">✦ Your Journey ✦</p>
        <h2 className="script-heading">The Itinerary</h2>
        <div className="sec-ornament"><span /><span className="orn-diamond">◆</span><span /></div>
      </div>

      {/* ── ITINERARY CARDS ── */}
      <section className="itin-list bg-striped">
        {itineraryData.map((item, index) => (
          <div
            key={index}
            className={`itin-card ${item.imageLeft ? "img-left" : "img-right"}`}
          >
            {/* Text Side */}
            <div className="itin-text-side">
              <span className="itin-day-label">✦</span>
              <h3 className="itin-day-num">{item.dayNumber}</h3>
              <h2 className="itin-day-title">{item.title}</h2>
              <div className="itin-rule" />
              <p className="itin-activity">{item.activity}</p>
            </div>

            {/* Image Side */}
            <div className="itin-img-side">
              <div className="itin-img-wrap">
                <img src={item.image} alt={item.title} className="itin-img" />
                <div className="itin-day-badge">{item.dayNumber}</div>
              </div>
            </div>
          </div>
        ))}
      </section>
      {/* <GeneralFAQ tripFaqs={DEFAULT_TRIP_FAQS} /> */}
      {/* ── FOOTER ── */}
      <footer className="footer bg-striped">
        <div className="footer-glow" />
        <p className="footer-ornament">✦ &nbsp; ✦ &nbsp; ✦</p>
        <p className="footer-script">Creating memories that last a lifetime</p>
        <Link to="/plan-your-trip" className="btn-outline">Customise my bachelorette</Link>
      </footer>
    </main>
  );
};

const cssStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Great+Vibes&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --vs-pink:       #E8115B;
    --vs-hot:        #C4507A;
    --vs-deep:       #8B1A4A;
    --vs-blush:      #F5C6D8;
    --vs-pale:       #FDE8F2;
    --vs-rose:       #D4618A;
    --gold:          #C9956A;
    --gold-light:    #E8C4A0;
    --stripe-a:      hsl(340, 55%, 92%);
    --stripe-b:      hsl(330, 40%, 96%);
    --dark:          #2A0A18;
    --text:          #3D1428;
    --muted:         #8B5070;
  }

  body {
    font-family: 'Jost', sans-serif;
    color: var(--text);
    overflow-x: hidden;
  }

  .bg-striped {
    background:
      linear-gradient(rgba(232, 17, 91, 0.07), rgba(244, 194, 215, 0.18)),
      repeating-linear-gradient(
        90deg,
        hsl(340, 55%, 92%) 0px,
        hsl(340, 55%, 92%) 20px,
        hsl(330, 40%, 96%) 20px,
        hsl(330, 40%, 96%) 40px
      );
  }

  /* ══ HERO ══ */
  .hero {
    min-height: 100vh;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .orb {
    position: absolute; border-radius: 50%;
    pointer-events: none; filter: blur(65px); mix-blend-mode: multiply;
  }
  .orb-1 {
    width: 560px; height: 560px; top: -140px; right: -140px;
    background: radial-gradient(circle, rgba(232,17,91,0.25) 0%, transparent 70%);
    animation: floatOrb 9s ease-in-out infinite;
  }
  .orb-2 {
    width: 400px; height: 400px; bottom: -70px; left: -90px;
    background: radial-gradient(circle, rgba(196,80,122,0.2) 0%, transparent 70%);
    animation: floatOrb 13s ease-in-out infinite reverse;
  }
  .orb-3 {
    width: 280px; height: 280px; top: 38%; left: 48%;
    transform: translate(-50%,-50%);
    background: radial-gradient(circle, rgba(232,17,91,0.18) 0%, transparent 70%);
    animation: floatOrb 7s ease-in-out infinite 1.8s;
  }
  @keyframes floatOrb {
    0%,100% { transform: translate(0,0) scale(1); }
    40%      { transform: translate(18px,-22px) scale(1.07); }
    70%      { transform: translate(-12px,10px) scale(0.95); }
  }

  .sparkle {
    position: absolute; color: var(--vs-pink);
    pointer-events: none; font-size: 0.7rem; opacity: 0.35;
    animation: twinkle 4s ease-in-out infinite;
  }
  .s1 { top: 12%; left: 14%; animation-delay: 0s; font-size: 0.5rem; }
  .s2 { top: 25%; right: 18%; animation-delay: 1.2s; }
  .s3 { bottom: 20%; left: 22%; animation-delay: 2.1s; font-size: 0.55rem; }
  .s4 { top: 60%; right: 12%; animation-delay: 0.7s; font-size: 0.45rem; color: var(--gold); }
  .s5 { bottom: 12%; right: 30%; animation-delay: 1.8s; font-size: 0.5rem; }
  @keyframes twinkle {
    0%,100% { opacity: 0.2; transform: scale(1); }
    50%      { opacity: 0.6; transform: scale(1.4) rotate(20deg); }
  }

  .pillar {
    position: absolute; top: 8%; bottom: 8%; width: 2px; border-radius: 2px;
    background: linear-gradient(180deg, transparent, rgba(232,17,91,0.4), rgba(201,149,106,0.3), transparent);
    pointer-events: none;
  }
  .pillar-l { left: 7%; }
  .pillar-r { right: 7%; }

  .hero-inner {
    position: relative; z-index: 2; text-align: center; padding: 3rem 2rem;
    animation: fadeUp 1s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(38px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .hero-eyebrow {
    display: flex; align-items: center; justify-content: center;
    gap: 1rem; margin-bottom: 2.5rem; animation: fadeUp 1s 0.15s ease both;
  }
  .eyebrow-line {
    display: block; height: 1px; width: 55px;
    background: linear-gradient(90deg, transparent, var(--vs-pink));
  }
  .eyebrow-line:last-child { background: linear-gradient(90deg, var(--vs-pink), transparent); }
  .eyebrow-text {
    font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 500;
    letter-spacing: 5px; text-transform: uppercase; color: var(--vs-deep); white-space: nowrap;
  }

  .hero-title {
    font-family: 'Cormorant Garamond', serif; font-weight: 300;
    font-size: clamp(3.8rem, 11vw, 8.5rem); line-height: 0.95;
    color: var(--dark); letter-spacing: 2px; margin-bottom: 0.6rem;
    animation: fadeUp 1s 0.25s ease both;
  }
  .hero-word { display: block; }
  .hero-script {
    display: block; font-family: 'Great Vibes', cursive; font-style: normal;
    font-size: 1.25em; color: var(--vs-pink); line-height: 1.1;
    text-shadow: 0 3px 28px rgba(232,17,91,0.3);
  }

  .hero-tagline {
    font-family: 'Jost', sans-serif; font-weight: 300; font-size: 0.82rem;
    letter-spacing: 4px; text-transform: uppercase; color: var(--muted);
    margin: 1.5rem 0 2rem; animation: fadeUp 1s 0.35s ease both;
  }

  .hero-divider {
    display: flex; align-items: center; justify-content: center;
    gap: 0.7rem; margin-bottom: 3rem; animation: fadeUp 1s 0.45s ease both;
  }
  .div-line {
    display: block; height: 1px; width: 65px;
    background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
  }
  .div-diamond { font-size: 0.52rem; color: var(--gold); }
  .div-dot { display: block; width: 4px; height: 4px; border-radius: 50%; background: var(--gold-light); }

  .hero-buttons {
    display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap;
    animation: fadeUp 1s 0.55s ease both;
  }

  .btn-filled {
    padding: 1rem 3.2rem;
    background: linear-gradient(135deg, var(--vs-deep), var(--vs-pink));
    color: #fff; border: none; cursor: pointer;
    font-family: 'Jost', sans-serif; font-weight: 500;
    letter-spacing: 4px; font-size: 0.77rem; text-transform: uppercase;
    box-shadow: 0 6px 28px rgba(232,17,91,0.42);
    transition: all 0.35s ease; position: relative; overflow: hidden;
  }
  .btn-filled:hover { transform: translateY(-3px); box-shadow: 0 14px 38px rgba(232,17,91,0.52); }

  .btn-outline {
    padding: 1rem 3.2rem;
    background: rgba(255,255,255,0.45); color: var(--dark);
    border: 1.5px solid rgba(232,17,91,0.45); cursor: pointer;
    font-family: 'Jost', sans-serif; font-weight: 400;
    letter-spacing: 4px; font-size: 0.77rem; text-transform: uppercase;
    backdrop-filter: blur(8px); transition: all 0.35s ease;
  }
  .btn-outline:hover {
    background: rgba(232,17,91,0.1); border-color: var(--vs-pink);
    color: var(--vs-deep); transform: translateY(-3px);
    box-shadow: 0 8px 22px rgba(232,17,91,0.22);
  }

  /* ══ SHARED TYPOGRAPHY ══ */
  .sec-label {
    font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 500;
    letter-spacing: 6px; text-transform: uppercase; color: var(--vs-deep); margin-bottom: 0.5rem;
  }
  .script-heading {
    font-family: 'Great Vibes', cursive;
    font-size: clamp(3rem, 8vw, 5.5rem);
    color: var(--dark); line-height: 1.1; margin-bottom: 0.8rem;
  }
  .sec-ornament {
    display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 1rem;
  }
  .sec-ornament span {
    display: block; height: 1px; width: 50px;
    background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
  }
  .orn-diamond { font-size: 0.55rem; color: var(--gold); }

  /* ══ MOODBOARD ══ */
  .moodboard-section { padding: 5rem 2rem 6rem; text-align: center; }
  .sec-intro { margin-bottom: 2.5rem; }
  .moodboard-wrap { display: flex; justify-content: center; }

  .moodboard-frame {
    position: relative; display: inline-block; padding: 1.3rem;
    background: rgba(255,255,255,0.55); backdrop-filter: blur(12px);
    box-shadow: 0 2px 0 rgba(232,17,91,0.35), 0 6px 40px rgba(232,17,91,0.15), 0 30px 80px rgba(0,0,0,0.1);
    border: 1px solid rgba(232,17,91,0.2);
    transition: transform 0.4s ease, box-shadow 0.4s ease;
  }
  .moodboard-frame:hover {
    transform: translateY(-7px) rotate(-0.3deg);
    box-shadow: 0 2px 0 rgba(232,17,91,0.5), 0 14px 55px rgba(232,17,91,0.22), 0 45px 100px rgba(0,0,0,0.15);
  }
  .moodboard-frame::before {
    content: ''; position: absolute; inset: 6px;
    border: 1px dashed rgba(232,17,91,0.25); pointer-events: none;
  }
  .mood-img { display: block; width: 100%; max-width: 1050px; }

  /* ══ ITINERARY HEADER ══ */
  .itin-header { padding: 5rem 2rem 3rem; text-align: center; }

  /* ══ ITINERARY LIST — NEW LAYOUT ══ */
  .itin-list {
    padding: 2rem 4rem 5rem;
    display: flex;
    flex-direction: column;
    gap: 3rem;
     background: linear-gradient(135deg, #f8e6ed 0%, #f5d6e1 40%, #f8ccd9 100%);
  }

  /* Each card row */
  .itin-card {
    display: flex;
    align-items: stretch;
    background: rgba(255, 255, 255, 0.62);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(232,17,91,0.15);
    border-radius: 20px;
    overflow: hidden;
    box-shadow:
      0 2px 0 rgba(232,17,91,0.3),
      0 12px 40px rgba(232,17,91,0.1),
      0 30px 70px rgba(0,0,0,0.07);
    transition: transform 0.35s ease, box-shadow 0.35s ease;
    min-height: 470px;
    width: 95%;
    max-width: 1100px;
    margin: 0 auto;
    position: relative;
  }
  .itin-card:hover {
    transform: translateY(-6px);
    box-shadow:
      0 2px 0 rgba(232,17,91,0.45),
      0 20px 55px rgba(232,17,91,0.18),
      0 40px 90px rgba(0,0,0,0.1);
  }

  /* img-right: text left, image right (default) */
  .itin-card.img-right { flex-direction: row; }
  /* img-left: image left, text right */
  .itin-card.img-left  { flex-direction: row-reverse; }

  /* Text side */
  .itin-text-side {
    flex: 1;
    padding: 3rem 3.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
  }
  .itin-text-side::after {
    content: '';
    position: absolute;
    top: 20%; bottom: 20%;
    right: 0;
    width: 1px;
    background: linear-gradient(180deg, transparent, rgba(232,17,91,0.2), transparent);
  }
  .itin-card.img-left .itin-text-side::after {
    right: auto; left: 0;
  }

  .itin-day-label {
    font-size: 0.6rem; color: var(--vs-pink); letter-spacing: 4px;
    margin-bottom: 0.5rem; display: block; opacity: 0.7;
  }

  .itin-day-num {
    font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 600;
    letter-spacing: 5px; text-transform: uppercase;
    color: var(--vs-deep); margin-bottom: 0.6rem;
  }

  .itin-day-title {
    font-family: 'Great Vibes', cursive;
    font-size: 2.8rem; color: var(--dark);
    line-height: 1.1; margin-bottom: 1rem;
  }

  .itin-rule {
    width: 50px; height: 1.5px; border-radius: 1px; margin-bottom: 1.2rem;
    background: linear-gradient(90deg, var(--vs-pink), transparent);
  }

  .itin-activity {
    font-family: 'Jost', sans-serif; font-weight: 300; font-size: 0.92rem;
    line-height: 1.8; color: var(--text); text-align: justify;
  }

  /* Image side */
  .itin-img-side {
    flex: 0 0 45%;
    position: relative;
    overflow: hidden;
  }

  .itin-img-wrap {
    width: 100%; height: 100%; position: relative;
    overflow: hidden;
  }

  .itin-img {
    width: 74%; 
    object-fit: cover;
    margin-top: 7%;
    display: block;
    border-radius: 12px;
    height: 380px;
    margin-left: 10%;
    transition: transform 0.6s ease;
  }
  .itin-card:hover .itin-img { transform: scale(1.05); }

  /* Day badge pill on image (like screenshot) */
  .itin-day-badge {
    position: absolute;
    top: 1.2rem; left: 1.2rem;
    background: linear-gradient(135deg, var(--vs-deep), var(--vs-pink));
    color: #fff;
    font-family: 'Jost', sans-serif; font-size: 0.78rem; font-weight: 500;
    letter-spacing: 3px; text-transform: uppercase;
    padding: 0.45rem 1.1rem;
    border-radius: 50px;
    box-shadow: 0 4px 16px rgba(232,17,91,0.45);
    margin-left: 7%;
    margin-top: 5%;
  }

  /* ══ FOOTER ══ */
  .footer {
    padding: 4rem 2rem; text-align: center; position: relative;
    border-top: 1px solid rgba(232,17,91,0.2);
  }
  .footer::before {
    content: ''; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: 220px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
  }
  .footer-glow {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
    width: 400px; height: 200px;
    background: radial-gradient(ellipse, rgba(232,17,91,0.1) 0%, transparent 70%);
    filter: blur(30px); pointer-events: none;
  }
  .footer-ornament {
    font-size: 0.65rem; letter-spacing: 10px; color: var(--vs-pink); margin-bottom: 1.2rem;
    position: relative; z-index: 1;
  }
  .footer-script {
    font-family: 'Great Vibes', cursive; font-size: 3rem; color: var(--dark);
    margin-bottom: 2rem; position: relative; z-index: 1;
    text-shadow: 0 2px 16px rgba(232,17,91,0.2);
  }

  /* ══ RESPONSIVE ══ */
  @media (max-width: 1100px) {
    .itin-card { width: 90%; }
  }

  @media (max-width: 900px) {
    .itin-list { padding: 2rem 1rem 4rem; gap: 2rem; }

    .itin-card { 
        flex-direction: column !important; 
        height: auto; 
        min-height: auto;
        width: 95%;
    }

    .itin-img-side { 
        width: 100%; 
        height: 300px;
        flex: none;
    }
    
    .itin-img { 
        width: 90%; 
        height: 250px; 
        margin: 25px auto 0;
    }

    .itin-day-badge {
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        margin-left: 0;
    }

    .itin-text-side { padding: 2rem 1.5rem; text-align: center; }
    .itin-text-side::after { display: none; }
    .itin-rule { margin: 0 auto 1.2rem; }
  }

  @media (max-width: 600px) {
    .pillar, .sparkle { display: none; }
    .hero { min-height: auto; padding-top: 8rem; padding-bottom: 2rem; }
    .hero-inner { padding: 1rem 1.5rem; }
    .hero-title { font-size: clamp(2rem, 10vw, 3.5rem); padding: 0 10px; }
    .hero-script { font-size: 0.9em; }
    .hero-tagline { font-size: 0.65rem; letter-spacing: 2px; margin: 0.8rem 0 1.2rem; padding: 0 15px; }
    .hero-divider { margin-bottom: 1.5rem; }
    .btn-outline { padding: 0.8rem 1.2rem; font-size: 0.7rem; letter-spacing: 2px; width: 85%; max-width: 280px; text-decoration: none; display: block; margin: 0 auto; text-align: center; }
    
    .moodboard-section { padding: 2rem 1rem; }
    .moodboard-frame { padding: 0.8rem; }
    
    .itin-header { padding: 2rem 1rem 1rem; }
    .itin-list { padding: 1rem 0.5rem 2rem; gap: 1.5rem; }
    .itin-day-title { font-size: 1.8rem; }
    .itin-activity { font-size: 0.82rem; line-height: 1.5; text-align: center; }
    .itin-text-side { padding: 1.5rem 1rem; }

    .footer-script { font-size: 2.2rem; margin-bottom: 1.5rem; }
    .footer { padding: 2.5rem 1rem; }
  }
`;

export default JapanMayBachelorette;
