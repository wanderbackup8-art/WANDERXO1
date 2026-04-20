import React, { useState, useEffect } from "react";
import { fetchDestinations } from "../../services/destinationService";
import styles from "./PrivateTrip.module.css";
import { useNavigate } from "react-router-dom";

const PrivateTrip = () => {
    const navigate = useNavigate();
    const [backendDestinations, setBackendDestinations] = useState([]);

    useEffect(() => {
        fetchDestinations("private")
            .then((data) => {
                setBackendDestinations(data);
            })
            .catch((err) => console.error("Failed to load private trips", err));
    }, []);

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.tripsGrid}>
                    {/* BACKEND PRIVATE TRIPS */}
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
                                        <span className={styles.airportCode}>{item.code || "PRV"}</span>
                                        <div className={styles.barcode}></div>
                                    </div>
                                    <div className={styles.buttonGroup}>
                                        <button className={styles.exploreBtn}>Explore</button>
                                        <button
                                            className={styles.customizeBtn}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate('/plan-your-trip');
                                            }}
                                        >
                                            Customize <br /> Your Trip
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default PrivateTrip;
