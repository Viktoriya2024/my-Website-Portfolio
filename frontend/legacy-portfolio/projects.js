// Real project data from the previous personal portfolio.
// NOT imported anywhere: kept so Viktoriya can decide what to publish on the VixDev site.
// `needsDecision` is a reminder that the project type (client / professional / demo)
// and permission to show it have not been confirmed yet.

export const legacyProjects = [
  {
    title: "Tattoo Platform",
    description: "A platform connecting tattoo artists with clients.",
    demoLink: "https://tattify-1.onrender.com/",
    githubLink: "https://github.com/WebDevFinalProject/tattify",
    images: ["tatoo1.png", "tattoo2.png", "tatto3.png", "tatto4.png", "tatto5.png", "tatto6.png"],
    needsDecision: true,
  },
  {
    title: "Ukrainian Ferien (WordPress)",
    description: "A website built with WordPress.",
    demoLink: "https://www.de-perspektive.de/",
    images: ["Ferien1.png", "Ferein2.png"],
    needsDecision: true,
  },
  {
    title: "Urday – Service Marketplace Platform",
    description:
      "A full-stack marketplace platform that connects clients with service providers. The platform allows providers to create profiles, publish services, and share upcoming events in the discuss section. Users can browse services, explore provider profiles, and interact with posted events. The project was built with a modern full-stack architecture using NestJS, Next.js, and PostgreSQL, with Stripe integration for payments.",
    techStack: ["NestJS", "Next.js", "PostgreSQL", "Stripe"],
    demoLink: "https://st.urday.de/en",
    images: ["urday1.png", "urday2.png", "urday3.png"],
    needsDecision: true,
  },
  {
    title: "Lode40 – Development Group Website",
    description:
      "A modern website developed for a Portugal-based development group to present their real estate projects and company services. The platform showcases property developments, project information, and company details, providing a clear and visually structured presentation for potential clients and partners.",
    techStack: ["Next.js", "Node.js", "React", "Tailwind CSS"],
    demoLink: "https://lode40.pt",
    images: ["lot40-1.png", "lot40-2.png", "lot-40-3.png"],
    needsDecision: true,
  },
  {
    // Was commented out on the old site.
    title: "Design Studio (E-Commerce)",
    description: "A modern e-commerce platform for a design studio.",
    demoLink: "https://viktoriya2024.github.io/Design-shop/",
    images: ["design1.png", "design2.png"],
    needsDecision: true,
  },
];

// Other files in ./images: fuji1–4.png (not referenced by the old site) and
// Portfolio_Image.jpg (old portrait photo).
