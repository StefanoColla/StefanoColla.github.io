export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: "In use" | "In development";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "febris",
    number: "01",
    name: "Febris",
    category: "Document Management & Verification",
    description:
      "An institutional platform for generating official documents and validating their authenticity through QR codes. Designed to simplify document workflows and provide reliable digital verification.",
    technologies: [
      "Node.js",
      "Express",
      "Supabase",
      "PDFKit",
      "QR Code",
    ],
    status: "In use",
    featured: true,
  },
  {
    id: "daneion",
    number: "02",
    name: "Daneion",
    category: "Internal Administrative Software",
    description:
      "An internal document management system developed to automate certificate generation and verification workflows within a municipal organization.",
    technologies: [
      "Node.js",
      "Express",
      "Excel",
      "Supabase",
      "PM2",
    ],
    status: "In use",
    featured: true,
  },
  {
    id: "prognosis",
    number: "03",
    name: "Prognosis",
    category: "Enterprise Information System",
    description:
      "A modular administrative information system designed to centralize institutional workflows, business rules and operational data management.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL",
    ],
    status: "In use",
    featured: true,
  },
  {
    id: "voxchater",
    number: "04",
    name: "VOXChater",
    category: "Communication Infrastructure",
    description:
      "A self-hosted communication platform concept focused on real-time messaging, notifications and voice-based interactions for organizations.",
    technologies: [
      "Kotlin",
      "Android",
      "FastAPI",
      "WebSocket",
      "PostgreSQL",
    ],
    status: "In development",
  },
];