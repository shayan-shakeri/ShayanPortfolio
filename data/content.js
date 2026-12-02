/**
 * Editable portfolio content.
 * Add a project by appending an object to `projects`.
 */

export const philosophyQuote =
  "I enjoy turning complicated ideas into structured, reliable, and useful software. My focus is not simply writing code, but designing systems and products that solve real problems.";

export const heroContent = {
  label: "Independent Developer · Software Builder",
  headline: "Engineering ideas into enduring software.",
  description:
    "I'm Shayan Shakeri, a full-stack developer focused on building thoughtful digital products, scalable systems, and software that makes complex workflows simpler.",
  meta: [
    { key: "Focus", value: "Mobile · Web · Backend" },
    { key: "Practice", value: "Independent" },
  ],
};

export const aboutContent = {
  title: "Beyond the code.",
  paragraphs: [
    "Good software begins before the first line of code. I spend as much time shaping the problem as I do writing the solution, because the cleanest implementation of the wrong idea is still the wrong product.",
    "My approach combines product thinking with engineering discipline. I design systems with clear boundaries, keep architecture as simple as the problem allows, and favor code that the next person can read and change with confidence.",
    "I stay curious. Each project teaches me something about trade-offs, about users, and about the quiet cost of complexity, and I bring those lessons to the next one.",
  ],
  highlights: [
    "Product thinking",
    "Engineering discipline",
    "System design",
    "Clean architecture",
    "Maintainability",
    "Curiosity and continuous learning",
  ],
  interests: ["Aerospace", "Cooking", "Tennis", "Violin", "Chess", "Psychology", "Reading"],
};

export const expertise = [
  {
    number: "I",
    title: "Application Development",
    items: ["Kotlin", "Kotlin Multiplatform", "Jetpack Compose", "Compose Multiplatform", "Mobile and desktop applications"],
  },
  {
    number: "II",
    title: "Backend Engineering",
    items: ["Ktor", "Spring Boot", "Go", "REST APIs", "Authentication", "Background processing"],
  },
  {
    number: "III",
    title: "Data & Infrastructure",
    items: ["PostgreSQL", "SQL", "Database architecture", "Linux", "Docker", "Git"],
  },
  {
    number: "IV",
    title: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "Responsive interfaces"],
  },
];

/** `link` stays null until a real external URL exists. */
export const projects = [
  {
    number: "01",
    name: "Arvand",
    category: "Cross-platform Enterprise Software",
    description:
      "A multi-platform business application designed around structured workflows, shared application logic, and a service-oriented backend.",
    technologies: ["Kotlin", "Compose Multiplatform", "Ktor", "PostgreSQL"],
    link: null,
  },
  {
    number: "02",
    name: "MediaFlow",
    category: "SaaS / Telegram Mini App",
    description:
      "A subscription-oriented media workflow product with a lightweight client experience and queue-based backend processing.",
    technologies: ["Ktor", "Go", "PostgreSQL", "Background Workers"],
    link: null,
  },
  {
    number: "03",
    name: "Enterprise Resource Planning",
    category: "ERP / Business Software",
    description:
      "Business software focused on messaging, announcements, billing workflows, permissions, and structured organizational data.",
    technologies: ["Spring Boot", "PostgreSQL", "Kotlin", "SQL"],
    link: null,
  },
];

export const principles = [
  { number: "01", title: "Clarity over cleverness.", body: "Code should explain itself. A clever solution that only its author understands is a liability." },
  { number: "02", title: "Systems over shortcuts.", body: "Shortcuts feel fast until they multiply. I design for how a system will behave as it grows." },
  { number: "03", title: "Maintainability over temporary convenience.", body: "Software lives far longer than the afternoon it was written in. Build it to be changed." },
  { number: "04", title: "Useful software over unnecessary complexity.", body: "Every feature and abstraction must earn its place by solving a real problem." },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "philosophy", label: "Philosophy" },
  { id: "contact", label: "Contact" },
];