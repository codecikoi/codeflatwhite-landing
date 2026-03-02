import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "hangul-quest",
    title: "Hangul Quest",
    tagline: "Master Korean writing with AI-powered lessons",
    description:
      "An interactive learning platform that uses AI to teach Hangul from scratch. Adaptive difficulty, real-time stroke feedback, and personalized review sessions help learners build confidence in reading and writing Korean characters.",
    url: "https://hangulquest.app",
    platforms: ["Web", "iOS", "Android"],
    techStack: ["Next.js", "Claude AI", "PostgreSQL", "Swift", "Kotlin"],
    features: [
      "AI-generated practice exercises",
      "Stroke order animations",
      "Spaced repetition system",
      "Progress analytics dashboard",
    ],
    gradient: "from-blue-500 to-cyan-500",
    accentColor: "blue",
  },
  {
    id: "seoul-connect",
    title: "Seoul Connect",
    tagline: "Your AI guide to navigating life in Korea",
    description:
      "A comprehensive assistant for Korean expats that handles everything from visa paperwork to finding apartments. AI-powered document translation, government process walkthroughs, and community recommendations tailored to your situation.",
    url: "https://seoulconnect.io",
    platforms: ["Web", "iOS"],
    techStack: ["React Native", "GPT-4", "Firebase", "Node.js", "Maps API"],
    features: [
      "Real-time document translation",
      "Visa process tracker",
      "Neighborhood recommendations",
      "Expat community forums",
    ],
    gradient: "from-purple-500 to-pink-500",
    accentColor: "purple",
  },
  {
    id: "konglish-ai",
    title: "Konglish AI",
    tagline: "Break the language barrier in real conversations",
    description:
      "A real-time conversation assistant that helps bridge Korean and English in everyday situations. From ordering at restaurants to negotiating rent, Konglish AI provides contextual translations and cultural nuances.",
    url: "https://konglish.ai",
    platforms: ["iOS", "Android"],
    techStack: ["Flutter", "Claude AI", "Whisper API", "Redis", "Go"],
    features: [
      "Real-time speech translation",
      "Cultural context notes",
      "Saved phrase library",
      "Offline mode for common phrases",
    ],
    gradient: "from-cyan-500 to-green-500",
    accentColor: "cyan",
  },
  {
    id: "k-culture-digest",
    title: "K-Culture Digest",
    tagline: "AI-curated Korean culture & news, your way",
    description:
      "A personalized content platform that aggregates, translates, and summarizes Korean news, entertainment, and cultural content. AI adapts to your interests and Korean proficiency level for the perfect reading experience.",
    url: "https://kculturedigest.com",
    platforms: ["Web", "Newsletter"],
    techStack: ["Next.js", "LangChain", "Supabase", "Python", "Resend"],
    features: [
      "AI-powered content curation",
      "Adjustable language difficulty",
      "Daily personalized digest",
      "Vocabulary builder integration",
    ],
    gradient: "from-pink-500 to-purple-500",
    accentColor: "pink",
  },
];
