/* =====================================================================
   PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   Edit everything on the site from this one file. No layout or code
   changes needed. Replace every "[ADD ...]" placeholder with real info.
   Links left as "#" render as disabled until you add a real URL.
   ===================================================================== */
window.PORTFOLIO = {
  meta: {
    title: "Jana | Portfolio",
    description: "[ADD a one-sentence description of you for search engines]"
  },

  profile: {
    name: "Jana",
    alias: "MJ",                       // shown in the nav logo
    photo: "",                         // [ADD photo path, e.g. assets/me.png]; shows in About once added
    roles: [                           // the first one is the headline
      "Junior software developer",
      "Problem solver",
      "Lifelong learner"
    ],
    tagline: "[ADD a one-line tagline about what you build and why]",
    location: "[ADD City, Country]",
    availability: "[ADD availability, e.g. Open to entry-level roles]",
    email: "[ADD email address]",
    linkedin: "#",                     // [ADD LinkedIn URL]
    linkedinLabel: "[ADD LinkedIn handle]",
    github: "#",                       // [ADD GitHub URL]
    githubLabel: "[ADD GitHub username]",
    resume: "#",                       // [ADD path, e.g. assets/resume.pdf]
    resumeLabel: "[ADD resume file]"
  },

  // Headings shown under each section key
  sections: {
    about: "A little about me",
    skills: "Tools I work with",
    experience: "Where I've worked",
    projects: "Selected work",
    education: "Education and certifications",
    contact: "Get in touch"
  },

  about: {
    paragraphs: [
      "[ADD bio paragraph 1: who you are and what got you into software]",
      "[ADD bio paragraph 2: what kind of problems you enjoy solving]",
      "[ADD bio paragraph 3: what you are looking for next]"
    ],
    learning: [
      "[ADD learning goal 1]",
      "[ADD learning goal 2]",
      "[ADD learning goal 3]"
    ]
  },

  // Each category is one row. A skill can have a small logo before its name.
  // icon: an image path or URL, e.g. "assets/icons/python.svg" or
  //   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  // Leave icon "" to show the name alone.
  skills: [
    {
      category: "Languages",
      items: [
        { name: "[ADD language]", icon: "" },
        { name: "[ADD language]", icon: "" },
        { name: "[ADD language]", icon: "" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "[ADD skill]", icon: "" },
        { name: "[ADD skill]", icon: "" },
        { name: "[ADD skill]", icon: "" }
      ]
    },
    {
      category: "Backend and data",
      items: [
        { name: "[ADD skill]", icon: "" },
        { name: "[ADD skill]", icon: "" },
        { name: "[ADD skill]", icon: "" }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "[ADD tool]", icon: "" },
        { name: "[ADD tool]", icon: "" },
        { name: "[ADD tool]", icon: "" }
      ]
    }
  ],

  experience: [
    {
      role: "[ADD Role]",
      company: "[ADD Company]",
      period: "[ADD Start – End]",
      bullets: [
        "[ADD what you did and the result]",
        "[ADD what you did and the result]"
      ]
    },
    {
      role: "[ADD Role]",
      company: "[ADD Company]",
      period: "[ADD Start – End]",
      bullets: [
        "[ADD what you did and the result]",
        "[ADD what you did and the result]"
      ]
    }
  ],

  // The first project gets the large lead card.
  projects: [
    {
      title: "ATARA",
      summary: "[ADD one-sentence summary of ATARA]",
      tags: ["[ADD tech]", "[ADD tech]", "[ADD tech]"],
      image: "",                       // [ADD image path, e.g. assets/atara.png]
      live: "#",                       // [ADD live URL]
      repo: "#",                       // [ADD repo URL]
      problem: "[ADD the problem ATARA solves]",
      approach: "[ADD how you approached and built it]",
      outcome: "[ADD the outcome and what you learned]"
    },
    {
      title: "[ADD Project 2]",
      summary: "[ADD one-sentence summary]",
      tags: ["[ADD tech]", "[ADD tech]"],
      image: "",
      live: "#",
      repo: "#",
      problem: "[ADD problem]",
      approach: "[ADD approach]",
      outcome: "[ADD outcome]"
    },
    {
      title: "[ADD Project 3]",
      summary: "[ADD one-sentence summary]",
      tags: ["[ADD tech]", "[ADD tech]"],
      image: "",
      live: "#",
      repo: "#",
      problem: "[ADD problem]",
      approach: "[ADD approach]",
      outcome: "[ADD outcome]"
    }
  ],

  education: [
    {
      type: "Degree",
      title: "[ADD Degree, Major]",
      institution: "[ADD Institution]",
      period: "[ADD Years]",
      details: "[ADD optional details, coursework, or honors]"
    },
    {
      type: "Certification",
      title: "[ADD Certification]",
      institution: "[ADD Issuer]",
      period: "[ADD Year]",
      details: "[ADD optional credential link or details]"
    }
  ],

  contact: {
    heading: "Send me a message",
    text: "[ADD a short, friendly line inviting recruiters to reach out]"
  },

  footer: {
    note: "Built with HTML, CSS, and vanilla JavaScript"
  }
};
