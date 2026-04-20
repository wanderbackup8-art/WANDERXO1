import React, { useRef, useState, useEffect } from "react";
import style from "./Terms.module.css";
import { LuChevronDown } from "react-icons/lu";

// Reusable component that handles internal scroll detection and sticky header
const ScrollableClause = ({ title, children }) => {
    const contentRef = useRef(null);
    const [canScroll, setCanScroll] = useState(false);

    const checkScroll = () => {
        if (contentRef.current) {
            // Check if the scroll height is greater than the client height
            const { scrollHeight, clientHeight, scrollTop } = contentRef.current;
            // Add a small buffer (2px) to prevent tiny miscalculations from keeping the arrow visible when at bottom
            setCanScroll(scrollHeight > clientHeight && scrollTop + clientHeight < scrollHeight - 2);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    return (
        <div className={style.clause}>
            <h2>{title}</h2>
            <div
                className={style.clauseContent}
                ref={contentRef}
                onScroll={checkScroll}
            >
                {children}
            </div>

            {/* Show the arrow only if the container is currently scrollable */}
            {canScroll && (
                <div className={style.scrollIndicator}>
                    <LuChevronDown />
                </div>
            )}
        </div>
    );
};

function Terms() {
    return (
        <div className={style.termsPage}>
            {/* Hero Section */}
            <section className={style.termsHero}>
                <div className={style.heroText}>
                    <h1>Terms & Conditions</h1>
                    <p>Legal policies and booking agreements for Wander XO</p>
                </div>
            </section>

            {/* Content Section */}
            <section className={style.termsContent}>
                <ScrollableClause title="1. Booking & Confirmation">
                    <ul>
                        <li>A booking is confirmed only after the initial deposit payment has been received by Wander XO LLC.</li>
                        <li>The deposit amount varies by trip and will be communicated at the time of booking.</li>
                        <li>All bookings are subject to availability until the deposit is received.</li>
                        <li>By making a payment, the traveler confirms that they have read, understood, and agreed to these Terms & Conditions.</li>
                    </ul>
                </ScrollableClause>

                <ScrollableClause title="2. Payment Policy">
                    <ul>
                        <li>A non-refundable deposit is required to secure a spot on any Wander XO trip.</li>
                        <li>The remaining balance must be paid as per the payment schedule communicated at the time of booking.</li>
                        <li>Full payment must be completed before the specified deadline. Failure to do so may result in cancellation of the booking without refund of the deposit.</li>
                        <li>Wander XO LLC reserves the right to release unpaid spots if payment deadlines are not met.</li>
                    </ul>
                </ScrollableClause>

                <ScrollableClause title="3. Payment Methods">
                    <p>Payments may be made through:</p>
                    <ul>
                        <li>Bank transfer</li>
                        <li>Credit or debit card</li>
                        <li>Online payment gateway</li>
                        <li>International wire transfer</li>
                    </ul>
                    <p>Any bank charges, currency conversion fees, transfer fees, or processing fees are the responsibility of the traveler.</p>
                </ScrollableClause>

                <ScrollableClause title="4. Pricing">
                    <ul>
                        <li>Prices are quoted per person unless otherwise stated.</li>
                        <li>Prices may change due to:
                            <ul>
                                <li>Currency fluctuations</li>
                                <li>Government taxes or regulatory changes</li>
                                <li>Supplier pricing adjustments</li>
                                <li>Airline or fuel surcharges</li>
                            </ul>
                        </li>
                    </ul>
                    <p>However, once full payment has been received, the trip price will remain fixed.</p>
                </ScrollableClause>

                <ScrollableClause title="5. Cancellation Policy">
                    <p>All cancellations must be made in writing via email.</p>
                    <p>Cancellation charges may apply depending on the time of cancellation:</p>
                    <ul>
                        <li>Deposit: 100% non-refundable</li>
                        <li>60–45 days before departure: 50% cancellation fee</li>
                        <li>44–30 days before departure: 75% cancellation fee</li>
                        <li>Less than 30 days before departure: 100% cancellation fee</li>
                    </ul>
                    <p>No refunds will be issued for:</p>
                    <ul>
                        <li>No-shows</li>
                        <li>Late arrivals</li>
                        <li>Unused services</li>
                        <li>Early departures from the trip</li>
                    </ul>
                </ScrollableClause>

                <ScrollableClause title="6. Visa & Travel Documents">
                    <ul>
                        <li>Travelers are responsible for obtaining valid visas, passports, and travel documentation.</li>
                        <li>Wander XO LLC may provide visa assistance or guidance, but visa approval is solely at the discretion of the respective embassy or consulate.</li>
                        <li>Visa rejection does not automatically qualify for a refund, as bookings and supplier payments may already be confirmed.</li>
                        <li>Documentation support is provided by Wander XO for Visa Applications to strengthen the application.</li>
                    </ul>
                </ScrollableClause>

                <ScrollableClause title="7. Travel Insurance">
                    <p>Travelers are strongly advised to obtain comprehensive travel insurance, covering:</p>
                    <ul>
                        <li>Medical emergencies</li>
                        <li>Trip cancellations</li>
                        <li>Personal liability</li>
                        <li>Lost baggage or travel interruptions</li>
                    </ul>
                    <p>Wander XO LLC will not be responsible for financial losses resulting from lack of travel insurance.</p>
                </ScrollableClause>

                <ScrollableClause title="8. Changes to Itinerary">
                    <p>Wander XO LLC reserves the right to:</p>
                    <ul>
                        <li>Modify itineraries</li>
                        <li>Change hotels, experiences, or transportation providers</li>
                        <li>Adjust schedules when necessary</li>
                    </ul>
                    <p>Changes may occur due to weather, operational requirements, safety considerations, or supplier availability. Equivalent alternatives will be provided where possible.</p>
                </ScrollableClause>

                <ScrollableClause title="9. Liability">
                    <p>Wander XO LLC acts as an intermediary between travelers and third-party suppliers, including airlines, hotels, transport providers, and activity operators.</p>
                    <p>Wander XO LLC shall not be liable for:</p>
                    <ul>
                        <li>Delays or cancellations caused by suppliers</li>
                        <li>Injury, illness, accidents, or loss of personal belongings</li>
                        <li>Natural disasters, political unrest, or unforeseen circumstances beyond our control.</li>
                    </ul>
                </ScrollableClause>

                <ScrollableClause title="10. Traveler Responsibilities">
                    <p>Travelers are expected to:</p>
                    <ul>
                        <li>Respect local laws and customs</li>
                        <li>Follow instructions from trip leaders and guides</li>
                        <li>Behave respectfully towards fellow travelers and hosts</li>
                    </ul>
                    <p>Wander XO LLC reserves the right to remove any traveler from a trip without refund if their behavior is disruptive, unsafe, or violates local laws.</p>
                </ScrollableClause>

                <ScrollableClause title="11. Chargebacks & Fraudulent Transaction Claims">
                    <p>By completing a payment to Wander XO LLC, the traveler confirms that the transaction is authorized and valid.</p>
                    <p>Travelers agree not to initiate a chargeback or report a transaction as fraudulent without first contacting Wander XO LLC to resolve the issue.</p>
                    <p>If a traveler initiates a chargeback, payment dispute, or fraud claim after agreeing to these Terms & Conditions or after services have been confirmed:</p>
                    <ul>
                        <li>Wander XO LLC reserves the right to cancel all bookings and services associated with the traveler.</li>
                        <li>Any future bookings with Wander XO LLC may be refused or suspended.</li>
                    </ul>
                    <p>If a false or fraudulent chargeback claim is made after receiving confirmation of services, Wander XO LLC reserves the right to:</p>
                    <ul>
                        <li>Submit all supporting documentation including booking confirmations, communication records, and payment authorization to the issuing bank or payment processor.</li>
                        <li>Pursue legal recovery of the disputed amount, including administrative costs, collection fees, and legal expenses.</li>
                    </ul>
                    <p>Initiating a chargeback after agreeing to these Terms constitutes a breach of contract.</p>
                </ScrollableClause>

                <ScrollableClause title="12. Force Majeure">
                    <p>Wander XO LLC shall not be liable for failure to perform obligations due to events beyond reasonable control, including:</p>
                    <ul>
                        <li>Natural disasters</li>
                        <li>Government restrictions or border closures</li>
                        <li>Pandemics</li>
                        <li>Airline disruptions</li>
                        <li>Political unrest or war</li>
                    </ul>
                    <p>Refunds or credits in such situations will depend on supplier and partner policies.</p>
                </ScrollableClause>

                <ScrollableClause title="13. Photography & Marketing">
                    <p>During Wander XO trips, photos and videos may be captured for marketing and promotional purposes.</p>
                    <p>By participating in the trip, travellers consent to the use of their images unless they explicitly request otherwise.</p>
                </ScrollableClause>

                <ScrollableClause title="14. Agreement">
                    <p>By making a payment, confirming a booking, or participating in a Wander XO trip, the traveler acknowledges that they have read, understood, and agreed to these Terms & Conditions and Payment Policy.</p>
                </ScrollableClause>

                <ScrollableClause title="15. Trip Transfer Policy">
                    <p>If a traveler is unable to attend a booked trip, Wander XO LLC may allow the booking to be transferred to another traveler, subject to the following conditions:</p>
                    <ul>
                        <li>Transfer requests must be submitted in writing at least 30 days before the trip departure date.</li>
                        <li>The replacement traveler must meet all travel requirements, including visa eligibility, documentation, and payment obligations.</li>
                        <li>Any name change fees, airline change fees, or administrative charges associated with the transfer will be the responsibility of the traveler requesting the transfer.</li>
                        <li>Wander XO LLC reserves the right to decline a transfer request if supplier policies or operational constraints prevent the change.</li>
                    </ul>
                    <p>Transfers are not guaranteed and remain subject to approval.</p>
                </ScrollableClause>

                <ScrollableClause title="16. Room Sharing Policy">
                    <p>Many Wander XO group trips operate on a shared accommodation basis.</p>
                    <ul>
                        <li>Solo travelers booking a shared room will be paired with another traveler of the same gender.</li>
                        <li>If a traveler prefers private accommodation, a single supplement fee will apply.</li>
                        <li>If a traveler books a shared room but no suitable roommate is available, Wander XO LLC reserves the right to:
                            <ul>
                                <li>Reassign room configurations where possible.</li>
                            </ul>
                        </li>
                    </ul>
                    <p>Roommate preferences will be considered.</p>
                </ScrollableClause>

                <ScrollableClause title="17. Minimum Group Size Requirement">
                    <p>Some Wander XO trips require a minimum number of participants to operate.</p>
                    <ul>
                        <li>If the minimum group size is not reached, Wander XO LLC reserves the right to:
                            <ul>
                                <li>Cancel the trip</li>
                                <li>Modify the itinerary</li>
                                <li>Offer an alternative travel date</li>
                                <li>Convert the trip to a private or smaller group format with adjusted pricing</li>
                            </ul>
                        </li>
                    </ul>
                    <p>Travelers will be notified in advance if such changes are necessary.</p>
                </ScrollableClause>

                <ScrollableClause title="18. Influencer & Media Rights">
                    <p>During Wander XO trips, photos and videos may be captured by:</p>
                    <ul>
                        <li>Wander XO staff</li>
                        <li>Professional photographers or videographers</li>
                        <li>Other travelers participating in the trip</li>
                    </ul>
                    <p>These materials may be used for:</p>
                    <ul>
                        <li>Marketing campaigns</li>
                        <li>Social media</li>
                        <li>Website content</li>
                        <li>Promotional materials</li>
                    </ul>
                    <p>By participating in a Wander XO trip, travelers grant Wander XO LLC permission to use their likeness, images, and videos for promotional purposes, unless they explicitly request otherwise in writing prior to the trip.</p>
                    <p>Travelers may also be featured in social media collaborations, reels, and promotional campaigns associated with Wander XO.</p>
                </ScrollableClause>

                <ScrollableClause title="19. Trip Leader Authority">
                    <p>Wander XO group trips are led by designated trip leaders or hosts.</p>
                    <p>The trip leader’s role is to ensure:</p>
                    <ul>
                        <li>Safety of the group</li>
                        <li>Smooth execution of the itinerary</li>
                        <li>Compliance with local laws and supplier requirements</li>
                    </ul>
                    <p>All travelers are expected to follow the reasonable instructions of the trip leader.</p>
                    <p>If a traveler’s behavior:</p>
                    <ul>
                        <li>Poses a risk to themselves or others</li>
                        <li>Disrupts the group experience</li>
                        <li>Violates local laws or regulations</li>
                    </ul>
                    <p>The trip leader has the authority to remove the traveler from the trip without refund.</p>
                    <p>Any additional costs incurred as a result of such removal will be the responsibility of the traveler.</p>
                </ScrollableClause>

                <ScrollableClause title="20. Alcohol & Responsible Conduct Policy">
                    <p>Some Wander XO trips may include social activities, nightlife experiences, or destinations where alcohol is available.</p>
                    <p>Travelers who choose to consume alcohol must do so responsibly and in accordance with local laws.</p>
                    <p>Wander XO LLC and its trip leaders will not be responsible for any incidents, injuries, damages, or legal issues resulting from excessive alcohol consumption or intoxicated behavior.</p>
                    <p>If a traveler’s conduct while under the influence of alcohol:</p>
                    <ul>
                        <li>Poses a safety risk</li>
                        <li>Causes disruption to the group</li>
                        <li>Violates local laws or venue policies</li>
                    </ul>
                    <p>Wander XO LLC reserves the right to remove the traveler from the activity or trip without refund.</p>
                    <p>Any costs arising from such behavior, including property damage or legal penalties, will be the sole responsibility of the traveler.</p>
                </ScrollableClause>

                <ScrollableClause title="21. Late Arrival & Missed Activity Policy">
                    <p>Travelers are responsible for arriving on time for all scheduled activities, tours, transfers, and departures.</p>
                    <p>If a traveler:</p>
                    <ul>
                        <li>Arrives late</li>
                        <li>Misses a scheduled activity or tour</li>
                        <li>Misses a flight, transfer, or meeting point</li>
                    </ul>
                    <p>Wander XO LLC will not be responsible for covering the cost of missed services.</p>
                    <p>Missed experiences are non-refundable, and the group itinerary will continue as scheduled.</p>
                    <p>Travelers are responsible for arranging and covering the cost of any alternative arrangements needed to rejoin the group.</p>
                </ScrollableClause>

                <ScrollableClause title="22. Health & Fitness Participation Clause">
                    <p>Some activities included in Wander XO itineraries may involve moderate physical activity, such as walking tours, hikes, water activities, or adventure experiences.</p>
                    <p>By booking a Wander XO trip, travelers confirm that they:</p>
                    <ul>
                        <li>Are physically and medically fit to participate in the activities included in the itinerary.</li>
                        <li>Have disclosed any relevant medical conditions that may affect participation.</li>
                    </ul>
                    <p>Wander XO LLC and its partners reserve the right to decline participation in certain activities if a traveler’s health or safety may be at risk.</p>
                    <p>Travelers participate in activities at their own risk, and Wander XO LLC shall not be liable for injuries resulting from voluntary participation in such activities.</p>
                </ScrollableClause>
            </section>
        </div>
    );
}

export default Terms;
