// Portfolio configuration.
// Add your real projects here. While `projects` contains placeholder entries
// (placeholder: true), the site shows elegant empty cards instead of fake work.
//
// Fields:
//   id           unique string
//   name         project name (string, or { de, en, ru, uk } for translations)
//   category     e.g. "Restaurant · Düsseldorf" (string or translated object)
//   description  short description (string or translated object)
//   technologies array of strings, e.g. ["React", "Vite"]
//   url          live website URL (optional)
//   caseStudyUrl link to a case study (optional)
//   type         "client" | "professional" | "demo"
//                  client       = your own VixDev client project
//                  professional = work done for an employer (shown as experience,
//                                 never as a VixDev client project)
//                  demo         = demo / concept / study project
//   image        { src: "/images/portfolio/my-project.webp", alt: "..." } or null
//   placeholder  true for empty slots (remove when you add a real project)
//
// Real projects from the old portfolio are kept in frontend/legacy-portfolio/
// so you can decide which ones to publish.

export const projects = [
  { id: "slot-1", placeholder: true, image: null },
  { id: "slot-2", placeholder: true, image: null },
  { id: "slot-3", placeholder: true, image: null },
];

// Example of a real entry (copy into the array above):
// {
//   id: "my-project",
//   name: "Project name",
//   category: { de: "Restaurant · Düsseldorf", en: "Restaurant · Düsseldorf" },
//   description: { de: "Kurze Beschreibung …", en: "Short description …" },
//   technologies: ["React", "Vite"],
//   url: "https://example.com",
//   caseStudyUrl: "",
//   type: "client",
//   image: { src: "/images/portfolio/my-project.webp", alt: "Homepage of …" },
// },
