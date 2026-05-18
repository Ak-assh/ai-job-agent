export type ApplicationStatus = "Applied" | "Interviewing" | "Offer" | "Rejected";

export interface Application {
  id: string;
  company: string;
  logoUrl?: string;
  role: string;
  matchScore: number;
  status: ApplicationStatus;
  dateApplied: string;
}

export interface DocumentAsset {
  id: string;
  name: string;
  type: "Resume" | "Cover Letter";
  lastUpdated: string;
  targetRole?: string;
}

export const mockApplications: Application[] = [
  {
    id: "1",
    company: "Google",
    role: "Senior Software Engineer",
    matchScore: 92,
    status: "Interviewing",
    dateApplied: "2026-05-10",
  },
  {
    id: "2",
    company: "Stripe",
    role: "Full Stack Developer",
    matchScore: 88,
    status: "Applied",
    dateApplied: "2026-05-15",
  },
  {
    id: "3",
    company: "Vercel",
    role: "Frontend Engineer",
    matchScore: 96,
    status: "Offer",
    dateApplied: "2026-04-28",
  },
  {
    id: "4",
    company: "Meta",
    role: "React Native Engineer",
    matchScore: 75,
    status: "Rejected",
    dateApplied: "2026-03-12",
  },
];

export const mockDocuments: DocumentAsset[] = [
  {
    id: "d1",
    name: "Frontend_Resume_v3.pdf",
    type: "Resume",
    lastUpdated: "2026-05-18",
    targetRole: "Frontend Engineer",
  },
  {
    id: "d2",
    name: "FullStack_Resume_v2.pdf",
    type: "Resume",
    lastUpdated: "2026-05-10",
    targetRole: "Full Stack",
  },
  {
    id: "d3",
    name: "Google_Cover_Letter.pdf",
    type: "Cover Letter",
    lastUpdated: "2026-05-09",
    targetRole: "Senior SWE",
  },
];
