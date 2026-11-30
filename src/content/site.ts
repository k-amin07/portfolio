export const site = {
  name: "Khizar Amin",
  role: "Forward Deployed Engineer",
  focus: "Backend & AI",
  company: { name: "PackageX", url: "https://packagex.io" },
  location: "Lahore, Pakistan",
  availability: "Open to remote roles and relocation",
  url: "https://khizaramin.com",

  /** The big sentence at the top of the home page. */
  headline:
    "I build backend and AI systems that seamlessly connect the tools companies already run.",

  /** Short intro under the headline. */
  intro: [
    "Forward Deployed Engineer at PackageX. I sit with client operations teams, map how their work actually happens, and ship it as workflows wired into their ERP, storefront, delivery and identity systems.",
    "Before that I spent two years building the platform's backend those workflows run on, and two years as lead backend engineer at a logistics startup.",
  ],

  email: "khizaramin95@gmail.com",

  /**
   * /resume is an in-site viewer for public/resume.pdf with download and
   * email buttons. To update the résumé, replace public/resume.pdf and
   * redeploy. No code changes.
   */
  resume: "/resume",
  resumePdf: "/resume.pdf",
  /**
   * Full-length (two-page) résumé. When public/resume-full.pdf exists,
   * /resume shows a Condensed / Full length switch, and the viewer,
   * Download PDF and Email it follow it. Delete the file to remove the switch.
   */
  resumeFullPdf: "/resume-full.pdf",

  socials: [
    { label: "GitHub", href: "https://github.com/k-amin07" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/k-amin07" },
    { label: "Medium", href: "https://medium.com/@khizaramin95" },
  ],

  /** "Off the clock" section. One string per paragraph; [text](url) makes a link. */
  about: [
    "I like trying new tools early, which mostly means breaking my own setup and writing down how I fixed it. A few of those notes have since helped other people avoid breaking theirs.",
    "Outside of work I box and bake to decompress. My Basque cheesecake is almost as popular as my write-ups (recipe credit: [Joshua Weissman](https://www.joshuaweissman.com/recipes/basque-cheese-cake-recipe)).",
  ],

  skills: [
    {
      group: "Backend",
      items: ["Node.js", "TypeScript", "Go", "Python", "REST", "GraphQL", "Prisma"],
    },
    {
      group: "Data",
      items: ["MySQL", "PostgreSQL", "Neo4j", "Redis", "Elasticsearch"],
    },
    {
      group: "AI & agents",
      items: [
        "Claude API",
        "Claude Code",
        "LangGraph",
        "LangChain",
        "RedisVL semantic caching",
        "Vision extraction",
        "Multi-agent systems",
        "Guardrails",
      ],
    },
    {
      group: "Integrations",
      items: [
        "NetSuite (SuiteQL, REST)",
        "Shopify Admin GraphQL",
        "Business Central",
        "Microsoft Graph / Entra ID",
        "Onfleet",
        "Ordergroove",
        "OAuth 2.0 / JWT",
        "SFTP",
      ],
    },
    {
      group: "Infra",
      items: [
        "AWS (EC2, S3, Lambda, SQS, CloudFormation)",
        "GCP Cloud Functions",
        "GitHub Actions",
        "Docker",
        "Vercel",
        "Sentry",
        "Linux",
      ],
    },
  ],
} as const;
