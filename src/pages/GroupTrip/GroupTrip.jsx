import React, { useState, useEffect } from "react";
import { fetchDestinations } from "../../services/destinationService";
import styles from "./GroupTrip.module.css";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

import japan from "../../assets/images/thaicard.png";
import korea from "../../assets/images/korea.png";
import greece from "../../assets/images/greece.jpg";
import albaniaCard from "../../assets/images/Albania card.jpeg";
import itly from "../../assets/images/itly.jpeg";
import turkey from "../../assets/images/turkeythumbnail.png";

const journeys = [
  
  {
    location: "Japan",
    date: "15th May-24th May, 2026",
    code: "NRT",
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
  {
    location: "Amalfi Coast with Amreen",
    date: "1st May - 7th May 2026",
    code: "NAP",
    page: "/Amalfi-Coast-with-Amreen",
    image: itly,
  },
  {
    location: "THAILAND LANTERN FESTIVAL",
    date: "23RD-29TH NOVEMBER, 2026",
    code: "CNX",
    page: "/thailand-lantern-festival",
    image: japan,
  },
  // {
  //   location: "ISTANBUL CAPPADOCIA ANTALYA",
  //   date: "13th-22nd August, 2026",
  //   code: "IST",
  //   page: "/turkey-trip-13th-22nd-august",
  //   image: turkey,
  // },
];

const GroupTrip = () => {
  const navigate = useNavigate();
  const [backendDestinations, setBackendDestinations] = useState([]);
  const [hiddenPages, setHiddenPages] = useState([]);

  useEffect(() => {
    // Load backend-created group destinations
    fetchDestinations("group")
      .then((data) => setBackendDestinations(data))
      .catch((err) => console.error("Failed to load destinations", err));

    // Load hidden hardcoded trips from backend
    fetch(`${API_BASE_URL}/hidden-trips`)
      .then((r) => r.json())
      .then((body) => {
        if (body.success) setHiddenPages(body.pages);
      })
      .catch(() => {}); // fail silently — show all trips if API unreachable
  }, []);

  const visibleJourneys = journeys.filter(
    (item) => !hiddenPages.includes(item.page)
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.tripsGrid}>
          {visibleJourneys.map((item, index) => (
            <div
              key={`static-${index}`}
              className={styles.ticketCard}
              onClick={() => navigate(item.page)}
            >
              <div className={styles.ticketTop}>{item.location}<br />{item.date}</div>
              <div className={styles.ticketImage}>
                <img src={item.image} alt={item.location} />
              </div>
              <div className={styles.ticketBottom}>
                <div className={styles.ticketBottomInner}>
                  <span className={styles.airportCode}>{item.code}</span>
                  <div className={styles.barcode}></div>
                </div>
                <button className={styles.exploreBtn}>Explore</button>
              </div>
            </div>
          ))}

          {backendDestinations.filter(item => item.status === 'published').map((item) => {
            const thumbUrl = item.thumbnail_url
              ? item.thumbnail_url
              : "https://via.placeholder.com/300x400?text=No+Image";

            return (
              <div
                key={item.id}
                className={styles.ticketCard}
                onClick={() => navigate(`/trip/${item.slug}`)}
              >
                <div className={styles.ticketTop}>
                  {item.title}<br />{item.travel_date}
                </div>
                <div className={styles.ticketImage}>
                  <img src={thumbUrl} alt={item.title} />
                </div>
                <div className={styles.ticketBottom}>
                  <div className={styles.ticketBottomInner}>
                    <span className={styles.airportCode}>{item.code || "AIR"}</span>
                    <div className={styles.barcode}></div>
                  </div>
                  <button className={styles.exploreBtn}>Explore</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GroupTrip;
