// The Live answer panel: the questions a visitor can ask and what each one cites.

export type Question = {
  id: string;
  prompt: string;
  /** "[1]" marks a citation, numbered to match `sources` below. */
  answer: string;
};

export const questions: Question[] = [
  {
    id: "shipped",
    prompt: "What have you shipped?",
    answer:
      "Three products now in real users' hands: a medical assistant that answers clinical questions from source documents [1], a public-affairs platform for UK consultancies [2], and a healthcare-monitoring SaaS [3].",
  },
  {
    id: "work",
    prompt: "How do you work?",
    answer:
      "I own a feature end to end: the database [3], the background jobs [2], the retrieval [1] and API layers, and the screen it finally lands on. AI products tend to break in the seams between those layers, which is where I do my best work.",
  },
  {
    id: "hire",
    prompt: "Can I hire you?",
    answer:
      "Yes. I'm open to remote work, anywhere. I'm based in Lahore on PKT, UTC+5, with working hours that overlap the US and Europe. Best fit: teams building serious AI or full-stack products.",
  },
];

export const sources = [
  { n: 1, slug: "neuromedica", name: "neuroMedica", meta: "Clinicians · FastAPI" },
  { n: 2, slug: "magnai", name: "Magnai", meta: "Agencies · Django" },
  { n: 3, slug: "lynxflow-health", name: "Lynxflow-Health", meta: "Facilities · Supabase" },
] as const;

/** Shown beside the answers for as long as they are pre-written. */
export const answerDisclosure = "Written from this page. No model is running.";
