export const COMMON_TRIP_FAQS = {
  payment: (balanceDue) => `Deposit OF 500$ is required to reserve your spot
Balance payment due on ${balanceDue}.
Payment plans are available upon request.`,
  
  cancellation: `Cancellation & Refund Policy

At Wander XO, we curate limited, premium group experiences. Due to advance payments made toward hotels, beach clubs, private boats, and logistics, the following cancellation policy strictly applies:

💳 Deposit Policy

All deposits are non-refundable and non-transferable.

Your spot is confirmed only after receipt of the deposit payment.

Deposits cannot be adjusted against future trips.

📆 Cancellation Timeline
60+ days before departure : Deposit is non-refundable.
Any additional payments made (excluding deposit) may be refunded minus administrative charges

59–31 days before departure : 50% of total trip cost is non-refundable.

30 days or less before departure : 100% of the trip cost is non-refundable

🔁 Name Change / Transfer Policy

Name changes are subject to hotel and supplier approval

Administrative fee may apply

Not guaranteed for all bookings`,

  insurance: `Travel Insurance (Strongly Recommended)
We highly recommend purchasing comprehensive travel insurance that covers:
Trip cancellation
Medical emergencies
Travel disruptions
Personal liability`
};

export const ALBANIA_FAQS = [
  {
    question: "Where do I have to fly in and fly out of?",
    answer: "For Albania with Jasmine, you have to fly in to Tirana [TIA] airport on 1st June and depart from the same airport on 8th June."
  },
  {
    question: "Who is this trip for?",
    answer: "This is a girls only trip hosted by Jasmine Dustin @jasminedustin\nThe trip is open to women 18+."
  },
  {
    question: "What is the payment structure?",
    answer: COMMON_TRIP_FAQS.payment("15th April 2026")
  },
  {
    question: "What is the cancellation policy?",
    answer: COMMON_TRIP_FAQS.cancellation
  },
  {
    question: "Is travel insurance required?",
    answer: COMMON_TRIP_FAQS.insurance
  }
];



export const GREECE_FAQS = [
  {
    question: "Where do I have to fly in and fly out of?",
    answer: "For Greek Summer, you have to fly in to Athens [ATH] airport on 19th June and depart from Mykonos [JMK] airport on 25th June."
  },
  {
    question: "Who is this trip for?",
    answer: "This trip is for those who seek the ultimate Mediterranean summer experience. It is open to all travelers 18+."
  },
  {
    question: "What is the payment structure?",
    answer: COMMON_TRIP_FAQS.payment("1st May 2026")
  },
  {
    question: "What is the cancellation policy?",
    answer: COMMON_TRIP_FAQS.cancellation
  },
  {
    question: "Is travel insurance required?",
    answer: COMMON_TRIP_FAQS.insurance
  }
];

export const JAPAN_FAQS = [
  {
    question: "Where do I have to fly in and fly out of?",
    answer: "For Blooming Japan, you have to fly in to Tokyo (Haneda [HND] or Narita [NRT]) airport on 15th May and depart from Osaka (Kansai [KIX]) airport on 24th May."
  },
  {
    question: "Who is this trip for?",
    answer: "This trip is for culture seekers and foodies who want to experience the blend of tradition and modernity in Japan. It is open to all travelers 18+."
  },
  {
    question: "What is the payment structure?",
    answer: COMMON_TRIP_FAQS.payment("1st April 2026")
  },
  {
    question: "What is the cancellation policy?",
    answer: COMMON_TRIP_FAQS.cancellation
  },
  {
    question: "Is travel insurance required?",
    answer: COMMON_TRIP_FAQS.insurance
  }
];

export const AMALFI_FAQS = [
  {
    question: "Where do I have to fly in and fly out of?",
    answer: "For Amalfi Coast with Amreen, you have to fly in and out of Naples International Airport [NAP] on 1st May and depart on 7th May."
  },
  {
    question: "Who is this trip for?",
    answer: "This trip is hosted by Amreen. It's designed for travelers who seek the ultimate Mediterranean experience. It is open to all travelers 18+."
  },
  {
    question: "What is the payment structure?",
    answer: COMMON_TRIP_FAQS.payment("15th March 2026")
  },
  {
    question: "What is the cancellation policy?",
    answer: COMMON_TRIP_FAQS.cancellation
  },
  {
    question: "Is travel insurance required?",
    answer: COMMON_TRIP_FAQS.insurance
  }
];

// Default for bachelorette or other trips
export const DEFAULT_TRIP_FAQS = ALBANIA_FAQS; // Or a more generic one
