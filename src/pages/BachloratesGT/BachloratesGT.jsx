import React, { useState, useEffect } from "react";
import { fetchDestinations } from "../../services/destinationService";
import styles from "./BachloratesGT.module.css";
import { useNavigate } from "react-router-dom";

const BachloratesGT = () => {
    const navigate = useNavigate();
    const [backendDestinations, setBackendDestinations] = useState([]);

    useEffect(() => {
        fetchDestinations("bachelorette")
            .then((data) => {
                setBackendDestinations(data);
            })
            .catch((err) => console.error("Failed to load bachelorette trips", err));
    }, []);


    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.tripsGrid}>

                    {/* BACKEND BACHELORETTE TRIPS */}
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
                                <div className={styles.ticketTop}>{item.title}<br />{item.travel_date}</div>
                                <div className={styles.ticketImage}>
                                    <img src={thumbUrl} alt={item.title} />
                                </div>
                                <div className={styles.ticketBottom}>
                                    <div className={styles.ticketBottomInner}>
                                        <span className={styles.airportCode}>{item.code || "BACH"}</span>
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

export default BachloratesGT;
