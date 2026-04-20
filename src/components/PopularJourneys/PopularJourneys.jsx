import React, { useState, useEffect, useRef } from "react";
import styles from "./PopularJourneys.module.css";
import { useNavigate } from "react-router-dom";
import { fetchDestinations } from "../../services/destinationService";

import japan from "../../assets/images/thaicard.png";
import korea from "../../assets/images/korea.png";
import greece from "../../assets/images/greece.jpg";
import { LuArrowRight } from "react-icons/lu";
import albaniaCard from "../../assets/images/Albania card.jpeg";
import turkey from "../../assets/images/turkeythumbnail.png";

const journeys = [
  // {
  //   location: "ISTANBUL CAPPADOCIA ANTALYA",
  //   date: "13th-22nd August, 2026",
  //   code: "IST",
  //   page: "/turkey-trip-13th-22nd-august",
  //   image: turkey,
  // },
  {
    location: "THAILAND LANTERN FESTIVAL",
    date: "23RD-29TH NOVEMBER, 2026",
    code: "CNX",
    page: "/thailand-lantern-festival",
    image: japan,
  },
  {
    location: "JAPAN",
    date: "15th May-24th May, 2026",
    code: "SHB",
    page: "/konichiwaa-japan-15th-may",
    image: korea,
  },
  {
    location: "Greek Summer",
    date: "19th June-25th June, 2026",
    code: "ATH",
    page: "/greek-summer-19th-25th-june",
    image: greece,
  },
  {
    location: "Albania with Jasmine",
    date: "1st June- 8th June 2026",
    code: "TIA",
    page: "/albania-with-jasmine",
    image: albaniaCard,
  },
];

const PopularJourneys = () => {
  const navigate = useNavigate();
  const [backendDestinations, setBackendDestinations] = useState([]);
  const [combinedTrips, setCombinedTrips] = useState([]);
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const resumeTimeoutRef = useRef(null);

  useEffect(() => {
    fetchDestinations("group")
      .then((data) => {
        setBackendDestinations(data);
      })
      .catch((err) => console.error("Failed to load destinations", err));
  }, []);

  useEffect(() => {
    // Normalize and combine trips
    const hardcoded = journeys.map((j) => ({
      title: j.location,
      travel_date: j.date,
      code: j.code,
      path: j.page,
      image: j.image,
    }));

    const backend = backendDestinations.filter(b => b.status === "published").map((b) => ({
      title: b.title,
      travel_date: b.travel_date,
      code: b.code || "AIR",
      path: `/trip/${b.slug}`,
      image: b.thumbnail_url || "https://via.placeholder.com/300x400?text=No+Image",
      id: b.id
    }));

    const baseList = [...hardcoded, ...backend];
    // Triple it for infinite scroll simulation
    if (baseList.length > 0) {
      setCombinedTrips([...baseList, ...baseList, ...baseList]);
    }
  }, [backendDestinations]);

  // Auto-scroll logic
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || combinedTrips.length === 0 || isHovered) return;

    let animationId;
    const scrollSpeed = 1.2; // Significantly increased speed

    const animate = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed;
        
        const totalContentWidth = scrollContainer.scrollWidth / 3;
        if (scrollContainer.scrollLeft >= totalContentWidth * 2) {
          scrollContainer.scrollLeft = totalContentWidth;
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [combinedTrips, isHovered]);

  // Set initial scroll position to middle section
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (scrollContainer && combinedTrips.length > 0) {
      const totalContentWidth = scrollContainer.scrollWidth / 3;
      scrollContainer.scrollLeft = totalContentWidth;
    }
  }, [combinedTrips]);

  // Handle manual scroll reset for infinite feel
  const handleScroll = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const totalContentWidth = scrollContainer.scrollWidth / 3;
    if (scrollContainer.scrollLeft <= 5) {
      scrollContainer.scrollLeft = totalContentWidth + 5;
    } else if (scrollContainer.scrollLeft >= totalContentWidth * 2 - 5) {
      scrollContainer.scrollLeft = totalContentWidth - 5;
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Group Trips</h2>
        <p className={styles.subheading}>
          ✔️ Curated itineraries  ✔️ Premium stays  ✔️ Like-minded travelers
        </p>
      </div>

      <div 
        className={styles.carouselWrapper}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => {
            clearTimeout(resumeTimeoutRef.current);
            setIsHovered(true);
        }}
        onTouchEnd={() => {
            clearTimeout(resumeTimeoutRef.current);
            resumeTimeoutRef.current = setTimeout(() => {
                setIsHovered(false);
            }, 1200); // 1.2s delay to let momentum scroll finish smoothly
        }}
        onScroll={handleScroll}
        ref={scrollRef}
      >
        <div className={styles.carousel}>
          {combinedTrips.map((item, index) => (
            <div
              className={styles.ticketCard}
              key={`${item.id || index}-${index}`}
              onClick={() => navigate(item.path)}
            >
              <div className={styles.ticketTop}>{item.title}<br /> {item.travel_date}</div>
              <div className={styles.ticketImage}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className={styles.ticketBottom}>
                <div className={styles.ticketBottomInner}>
                  <span className={styles.airportCode}>{item.code}</span>
                  <div className={styles.barcode}></div>
                </div>
                <button className={styles.exploreBtn}>
                  Explore
                  <span className={styles.arrow}>
                    <LuArrowRight
                      fontSize={18}
                      style={{
                        padding: "2px",
                        color: "#fff",
                        background: "#000000ff",
                        borderRadius: "50%",
                      }}
                    />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularJourneys;
