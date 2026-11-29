import type { Degree, Job } from "./types";

/**
 * Work history, newest first.
 *
 * New job:        add a Job object at the top of `jobs`.
 * Leaving a job:  set `end` on its current Position (e.g. end: "2027-02").
 * Promotion:      add a new Position at the top of that job's `positions`
 *                 and set `end` on the previous one.
 */
export const jobs: Job[] = [
  {
    company: "PackageX",
    url: "https://packagex.io",
    location: "Remote",
    blurb:
      "US-based logistics and inventory platform. Clients keep their ERP and storefront; PackageX connects them and runs the warehouse floor.",
    caseStudies: [
      "fulfillment-operations",
      "inbound-receiving",
      "operations-platform",
      "agent-orchestrator",
    ],
    positions: [
      {
        title: "Forward Deployed Engineer (Backend & AI)",
        start: "2026-04",
        end: null,
        highlights: [
          "Map US clients' operations onto the platform's APIs as PackageX Workflows (modular, block-based flows) and ship them for $250K+ ARR accounts, working with product and engineering across the US, Europe and Pakistan.",
          "Built the integration layer and 20 production workflows for a multi-location fresh pet-food brand: NetSuite, Shopify, Onfleet and Ordergroove behind proxy workflows that own auth, caching and idempotency.",
          "Designed and shipped AI-assisted inbound receiving for a residential care provider: a label photo is read by vision inference and routed to a PO, a person or an exceptions queue, backed by Entra ID, EMR and Business Central syncs.",
          "Built a remote orchestrator for Claude Code agents: parallel sessions in isolated git worktrees, a live terminal in the browser, steerable from a phone.",
        ],
      },
      {
        title: "Senior Node.js Developer",
        start: "2024-01",
        end: "2026-04",
        highlights: [
          "Built most of the platform's warehouse logistics APIs in Node.js and Prisma on MySQL: fulfillments, manifests, parcels, items, audits and cycle counts, documents, imports and batches. These APIs now serve accounts ranging from a multi-location pet-food brand to a global automaker, and client workflows run on top of them.",
          "Owned the asset management module end to end: lifecycle, assignment, maintenance and warranty states, imports, and lock-contention fixes on the write path.",
          "Engineered lease-based Redis coordination, after the leases in Facebook's Memcache paper, for safe idempotent writes under high-concurrency MySQL workloads.",
          "Built cloud printing APIs and the PDF template engine; made label-sheet generation about 3.5× faster by deduplicating and prefetching image fetches.",
          "Connected NetSuite and legacy client systems (sales orders, partial fulfillments, tax, purchase orders) and maintained CI/CD with GitHub Actions.",
        ],
      },
    ],
    stack: ["Node.js", "TypeScript", "Prisma", "MySQL", "Redis", "GCP", "Claude", "Workflows"],
  },
  {
    company: "Bridgelinx",
    url: "https://www.bridgelinxpk.com",
    location: "Lahore, Pakistan",
    blurb: "Digital freight platform; the first Pakistani startup to raise a $10M seed round.",
    positions: [
      {
        title: "Lead Backend Engineer",
        start: "2022-02",
        end: "2024-01",
        highlights: [
          "Built most of the backend APIs as the company moved off Firebase onto its own backend for 9 web and mobile apps (Node.js, Apollo GraphQL, Neo4j), then led two engineers to speed up delivery as the seed-stage company scaled.",
          "Redesigned the core data model in Neo4j to separate client orders (import and export containers to move) from carrier jobs (the trucks that move them). The old architecture couldn't represent what actually happens: nobody knows in advance which truck will pick up which container, one client can have several orders running at once, and a container may be destuffed and its goods shifted into one or more other containers.",
          "The order and job split replaced manual record keeping, so more than 95% of business use cases ran through the platform, and laid the groundwork for reverse load matching and backhauling.",
          "Migrated all existing business data from Firebase to Neo4j with a migration tool that kept it consistent, so teams could run detailed analysis and forecasting.",
          "Key contributor to the company's fintech vertical: invoice factoring for brokers, projected to raise revenue by up to 15%.",
          "Ran AWS infrastructure and CI/CD: CloudFormation stacks, push-to-deploy pipelines from GitHub, EC2, S3, Lambda and SQS. Cut deployment time by 50%.",
        ],
      },
    ],
    stack: ["Node.js", "GraphQL", "Neo4j", "Redis", "AWS", "CloudFormation"],
  },
  {
    company: "Eastman Enterprises",
    url: "https://www.linkedin.com/company/eastman-enterprises-pk/",
    location: "Lahore, Pakistan",
    positions: [
      {
        title: "Software Engineer",
        start: "2021-08",
        end: "2022-01",
        highlights: [
          "Integrated digital payment solutions into a client's backend, cutting payment processing time by 30% and raising transaction efficiency by 20%.",
          "Added automated reply prompts to the company's support chatbot using SVO extraction, word stemming and category classification, cutting average resolution time by 30%.",
          "Hardened the APIs against SQL injection and cross-site scripting with input validation and sanitization.",
        ],
      },
    ],
  },
  {
    company: "LUMS",
    url: "https://lums.edu.pk",
    location: "Lahore, Pakistan",
    blurb: "Research with Dr. Ihsan Ayyub Qazi and Dr. Zartash Uzmi.",
    positions: [
      {
        title: "Research Assistant",
        start: "2019-03",
        end: "2021-08",
        highlights: [
          "Worked on Advention, which cuts latency for people using Tor to get around censorship and serves them relevant ads.",
          "Prototyped LasTor- and NavigaTor-style path selection for latency before settling on power-of-d-choices circuit selection.",
          "Built a crawler that collected ads from sites on the Alexa top list: Selenium drove a full Chrome under Xvfb, because sites block headless browsers; Stem controlled Tor; and a proxy auto-config file sent only selected traffic through Tor.",
          "Built measurement tooling to study how GDPR affected page load times.",
        ],
      },
    ],
    stack: ["Python", "Tor", "Stem", "Selenium", "Measurement"],
  },
];

export const education: Degree[] = [
  {
    school: "Lahore University of Management Sciences (LUMS)",
    degree: "MS Computer Science",
    start: "2022-08",
    end: "2025-05",
    location: "Lahore, Pakistan",
    notes: [
      "Completed while working full time, first at Bridgelinx and then at PackageX.",
      "Thesis: a cost-effective framework for online content moderation using LLMs, advised by Dr. Ihsan Ayyub Qazi and Dr. Zafar Qazi.",
      "Merit scholarship: 60% fee waiver (2023–2024).",
      "Coursework: Distributed Systems, Reinforcement Learning, Information Retrieval, Design & Analysis of Algorithms, Topics in Internet Research.",
    ],
  },
  {
    school: "FAST National University (NUCES)",
    degree: "BS Computer Science",
    start: "2014-08",
    end: "2019-01",
    location: "Lahore, Pakistan",
    notes: ["President of SOFTEC 2018: led a 200+ person team to run Pakistan's largest IT event."],
  },
];
