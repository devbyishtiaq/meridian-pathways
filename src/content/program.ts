/**
 * ============================================================================
 *  CONTENT — EDIT THIS FILE TO UPDATE THE SITE
 * ============================================================================
 *  Every value marked `verified: false` renders with a visible "verify"
 *  marker on the page so an unconfirmed figure cannot quietly ship as fact.
 *
 *  To publish a value: replace the text with the confirmed detail and set
 *  `verified: true`. The marker disappears automatically.
 *
 *  Do NOT state fees, recognition status, scholarship amounts or intake
 *  dates as fact until they are confirmed against official university or
 *  regulatory sources.
 * ============================================================================
 */

export type Fact = { value: string; verified: boolean; note?: string };

const unverified = (value: string, note?: string): Fact => ({
  value,
  verified: false,
  note,
});

export const admissionSteps = [
  {
    number: "01",
    title: "Free Assessment",
    summary: "Profile review",
    detail:
      "You share your academic results and basic details. We review them against the university's published eligibility criteria and tell you honestly whether the pathway is realistic for you.",
  },
  {
    number: "02",
    title: "Counselling",
    summary: "Discuss eligibility & options",
    detail:
      "A one-to-one conversation covering eligibility, costs, timelines, what studying in China actually involves, and what it will mean for practising medicine afterwards.",
  },
  {
    number: "03",
    title: "Documents",
    summary: "Academic + identification documents",
    detail:
      "We give you a precise checklist — academic transcripts, certificates, passport, photographs — and check each document before anything is submitted.",
  },
  {
    number: "04",
    title: "Application",
    summary: "Application submitted to university",
    detail:
      "Your application is prepared and submitted to the university. You are told what was sent and when, and we follow up on its progress.",
  },
  {
    number: "05",
    title: "Admission & Visa",
    summary: "Offer/admission + visa guidance",
    detail:
      "If the university issues an admission offer and the accompanying documents, we guide you through the student visa application and the paperwork it requires.",
  },
  {
    number: "06",
    title: "Arrival in China",
    summary: "Pickup → accommodation → registration → support",
    detail:
      "Airport pickup, help settling into accommodation, university registration, and a local point of contact once you are on the ground.",
  },
] as const;

export const scholarshipStages = [
  {
    title: "Academic Performance",
    detail: "Results across your semesters at the university.",
  },
  {
    title: "Attendance & University Requirements",
    detail: "Attendance, conduct, and any further conditions the university applies.",
  },
  {
    title: "Eligibility",
    detail: "Meeting the criteria published by the university for that scholarship.",
  },
  {
    title: "University Evaluation",
    detail: "The university reviews and compares eligible candidates.",
  },
  {
    title: "Scholarship Decision",
    detail: "The award decision is made and communicated by the university.",
  },
] as const;

export const supportPhases = [
  {
    phase: "Before Departure",
    items: [
      {
        title: "Pre-departure guidance",
        detail:
          "What to pack, what to expect on arrival, and how the first weeks typically run.",
      },
      {
        title: "Visa guidance",
        detail: "Document preparation and guidance through the student visa process.",
      },
      {
        title: "Travel preparation",
        detail: "Flight timing, routing advice and coordinating your arrival window.",
      },
    ],
  },
  {
    phase: "Upon Arrival",
    items: [
      {
        title: "Airport pickup",
        detail: "You are met on arrival rather than finding your own way to campus.",
      },
      {
        title: "Accommodation assistance",
        detail: "Help getting into your accommodation and sorting the essentials.",
      },
      {
        title: "University registration",
        detail: "Support through campus registration and the required formalities.",
      },
    ],
  },
  {
    phase: "After Arrival",
    items: [
      {
        title: "Local orientation",
        detail:
          "Getting oriented in Zhangjiakou — essentials, transport, and getting settled.",
      },
      {
        title: "Ongoing student support",
        detail: "A point of contact in China for the questions that come up later.",
      },
      {
        title: "Communication & coordination",
        detail:
          "Help communicating with university offices and keeping families in Pakistan updated.",
      },
    ],
  },
] as const;

/** ---- HBNU program facts. Verify each before publishing. ---- */
export const hbnu = {
  overview: unverified(
    "Hebei North University is a public university located in Zhangjiakou, Hebei Province, China, offering an English-medium MBBS programme to international students.",
    "Confirm public/provincial status, founding details and international student history against the official university site.",
  ),
  duration: unverified(
    "Typically 6 years, including an internship year",
    "Confirm exact programme length and internship structure with the university.",
  ),
  medium: unverified(
    "English-medium instruction, with Chinese language study alongside",
    "Confirm the medium of instruction and language requirements.",
  ),
  intake: unverified(
    "Annual intake — confirm current dates",
    "Confirm intake month and application deadline for the current cycle.",
  ),
  location:
    "Zhangjiakou, Hebei Province — north-west of Beijing and connected to the capital by high-speed rail.",
  eligibility: [
    unverified("Completion of FSc (Pre-Medical) or an equivalent qualification"),
    unverified("Minimum required percentage in intermediate/A-Level"),
    unverified("MDCAT requirement — confirm whether required and the minimum score"),
    unverified("Minimum age requirement"),
    unverified("Valid passport with sufficient remaining validity"),
    unverified("Medical fitness and any further university requirements"),
  ],
  fees: unverified(
    "Tuition, accommodation and living costs are confirmed only after verification against official university figures.",
    "Publish an itemised, dated fee table only once confirmed in writing by the university.",
  ),
  scholarship: unverified(
    "Scholarship opportunities may be available to students who maintain strong academic performance and meet the applicable university criteria during their studies.",
    "Confirm which scholarship schemes exist, their criteria and award values.",
  ),
} as const;

export const faqs = [
  {
    q: "Is Hebei North University suitable for Pakistani students?",
    a: "Suitability depends on your academic profile, your budget and what you intend to do after graduating. We assess your results against the university's published criteria and give you a straight answer — including when the answer is that it is not the right fit. Details of the programme should be confirmed against the university's official information before you decide.",
  },
  {
    q: "What are the MBBS eligibility requirements?",
    a: "Broadly, completion of FSc (Pre-Medical) or an equivalent qualification, a minimum percentage, a valid passport, and the university's own admission requirements. The exact thresholds are set by the university and change between intakes — we confirm the current criteria for you during assessment rather than quoting figures that may be out of date.",
  },
  {
    q: "Is MDCAT required?",
    a: "MDCAT requirements for Pakistani students studying medicine abroad are set by Pakistani regulatory authorities and can change. This directly affects your ability to practise in Pakistan after graduating, so it is one of the first things we check with you — and we will tell you plainly what the current requirement is rather than what is convenient.",
  },
  {
    q: "What is the total cost?",
    a: "We do not publish cost figures we have not verified. During assessment and counselling you receive a written breakdown of tuition, accommodation and estimated living costs based on the university's current published figures, so you can plan against real numbers rather than estimates.",
  },
  {
    q: "Are scholarships available?",
    a: "Scholarship opportunities can be available to students who maintain strong academic performance and meet the applicable university criteria during their studies. Scholarships are awarded by the university, not by us, and are never guaranteed. Anyone promising you a guaranteed scholarship before you have applied is not being straight with you.",
  },
  {
    q: "How does the application process work?",
    a: "Six stages: free assessment, counselling, document preparation, application submission, admission and visa, then arrival in China. You are told what is happening at each stage and what is needed from you.",
  },
  {
    q: "How long does admission take?",
    a: "Timelines depend on the intake cycle, how quickly documents are ready and the university's own processing. We give you the expected timeline for your specific intake during counselling and keep you updated as your application moves.",
  },
  {
    q: "Do you provide airport pickup?",
    a: "Yes. You are met on arrival in China rather than having to find your own way to campus — this is part of our arrival support, and it is coordinated by our China-side team.",
  },
  {
    q: "Do you help with accommodation?",
    a: "Yes. We assist with getting into your accommodation on arrival and sorting out the practical essentials in your first days.",
  },
  {
    q: "What happens after I arrive in China?",
    a: "Airport pickup, accommodation, university registration and local orientation, followed by an ongoing point of contact in China for questions that come up during your studies.",
  },
] as const;
