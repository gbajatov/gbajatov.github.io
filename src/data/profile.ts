// Content sourced from "Goce Bajatov CV 2026". Phone and email are intentionally omitted: contact goes through LinkedIn.

export const profile = {
  name: "Goce Bajatov",
  title: "Azure Software Architect",
  location: "Skopje, Macedonia",
  links: {
    linkedin: "https://mk.linkedin.com/in/goce-bajatov-01672340",
    github: "https://github.com/gbajatov",
    credly: "https://www.credly.com/users/goce-bajatov/badges",
  },
  intro: [
    "I am a client-focused architect, software developer, and team leader with more than ten years of experience across many technology stacks, deployment targets, and development approaches. I am passionate about Azure and cloud computing.",
    "I have delivered more than 20 projects in finance, sales, and goods production for clients in Europe and the United States, working as a senior developer, team lead, technical lead, and architect. I have guided team members and clients on architecture and system design, and spent most of my career modernizing existing solutions and designing, building, and integrating new ones into evolving systems.",
    "Recently, my architecture work has centered on improving current-state systems and drawing up evolution roadmaps that move solutions toward a more efficient cloud environment and the SaaS model.",
  ],
  skills: [
    "Software Architecture",
    "Cloud Architecture (Azure)",
    "Software Development",
    "Distributed Systems Development",
    "Framework Design",
    "Software Design Patterns",
    "Refactoring",
    "Code Reviews",
    "Problem Analysis",
    "Problem Resolution",
    "Technical Discussions Mediation",
    "Team Leadership",
  ],
  education: {
    school: "Ss. Cyril and Methodius University, Skopje",
    faculty: "Faculty of Electrical Engineering and Information Technologies",
    degree: "Informatics and Computer Engineering",
    year: "2010",
  },
};

export type Position = {
  role: string;
  company: string;
  period: string;
  summary?: string;
};

export const positions: Position[] = [
  {
    role: "System Architect, .NET & Azure",
    company: "Scalefocus",
    period: "Mar 2022 – Present",
    summary:
      "Architecture reviews, modernization proposals and evolution roadmaps for clients in Europe and the US, from current-state analysis to cloud and SaaS targets.",
  },
  {
    role: "Lead Software Developer",
    company: "Scalefocus",
    period: "Feb 2020 – Mar 2022",
    summary:
      "Offshore tech team lead for a US enterprise (4.5B revenue), decoupling a legacy C++/Oracle ERP into .NET Core microservices with Blazor, Mongo and Kafka.",
  },
  {
    role: "Software Developer",
    company: "NI TEKNA – Intelligent Technologies",
    period: "Jan 2014 – Feb 2020",
    summary:
      "Senior developer and technical lead on 10+ projects: ASP.NET, SQL Server, Azure services, social network integration, push notifications and Angular, with a focus on scaling, resiliency and SaaS design.",
  },
  {
    role: "Junior Software Developer",
    company: "NI TEKNA – Intelligent Technologies",
    period: "Jan 2011 – Jan 2014",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  since: string;
};

export const certifications: Certification[] = [
  { name: "Claude Certified Architect – Foundations", issuer: "Anthropic", since: "Sep 2026" },
  { name: "Agentic AI Business Solutions Architect", issuer: "Microsoft", since: "Jun 2025" },
  { name: "Fabric Data Engineer Associate", issuer: "Microsoft", since: "Jun 2025" },
  { name: "Azure AI Engineer Associate", issuer: "Microsoft", since: "Jan 2024" },
  { name: "Azure Solutions Architect Expert", issuer: "Microsoft", since: "Dec 2021" },
  { name: "DevOps Engineer Expert", issuer: "Microsoft", since: "Jun 2020" },
  { name: "Azure Developer Associate", issuer: "Microsoft", since: "Aug 2019" },
];

export type Project = {
  title: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
  sdlc?: string[];
};

export const projects: Project[] = [
  {
    title: "Enterprise feature platform",
    role: "System Architect · Team Lead",
    period: "Dec 2023 – Present",
    description: "Propose architectural and technical solutions for new features, and implement them.",
    tech: [".NET 8", "Dapr", "Dapper", "Oracle"],
    sdlc: ["Azure DevOps Server", "Azure Pipelines", "Git"],
  },
  {
    title: "Legacy desktop modernization review",
    role: "System Architect",
    period: "Oct 2023 – Nov 2023",
    description: "Reviewed a legacy on-prem client/server WPF application and proposed a modernization solution.",
    tech: [".NET", "WPF", "Client/server"],
    sdlc: ["Azure DevOps", "Azure Pipelines", "Git"],
  },
  {
    title: "Greenhouse gas accounting (POC)",
    role: "System Architect · Lead Developer",
    period: "Sep 2023 – Dec 2023",
    description:
      "Designed an early-requirements solution for greenhouse gas accounting and prepared the initial domain-separated implementation.",
    tech: ["Modular monolith", ".NET 8", "SQL", "React"],
    sdlc: ["Azure DevOps", "Azure Pipelines", "Git"],
  },
  {
    title: "Contractor & PPE management ERP",
    role: "System Architect",
    period: "Aug 2023 – Oct 2023",
    description:
      "Designed and architected a multi-domain ERP for the oil industry, managing contractors and personal protective equipment.",
    tech: ["Microservices", ".NET 8", "Postgres", "Kubernetes"],
    sdlc: ["Azure DevOps", "Azure Pipelines", "Git", "ELK"],
  },
  {
    title: "Azure integration connector",
    role: "System Architect · Lead Developer",
    period: "Aug 2023",
    description: "Reviewed and updated an Azure connector to align with a UK client's current system.",
    tech: ["Azure Functions", "Azure App Service", "Azure Logic Apps"],
    sdlc: ["Azure DevOps", "Azure Pipelines", "Git", "ELK"],
  },
  {
    title: "Mobile banking platform proposal",
    role: "System Architect",
    period: "May 2023",
    description:
      "Designed a complete mobile banking solution proposal, including an evolution roadmap, for back end, mobile and web.",
    tech: [".NET 7", "Blazor", "Blazorise", "MongoDB", "ASP.NET Razor Pages"],
    sdlc: ["Azure DevOps Server", "Azure Pipelines", "Git", "ELK"],
  },
  {
    title: "Background processing modernization & SaaS roadmap",
    role: "System Architect",
    period: "Feb 2019 – May 2023",
    description:
      "Deep analysis of a legacy VB.NET background task processing system. Designed a transitional and modern architecture with a cloud-targeted evolution roadmap, a phased delivery plan with team sizing, and a roadmap to a SaaS model.",
    tech: [".NET Core microservices", "Blazor", "MongoDB", "Azure Service Bus", "VB.NET", "SQL Server"],
    sdlc: ["Azure DevOps", "Azure Pipelines", "Git"],
  },
  {
    title: "Legacy ERP decoupling (US enterprise, 4.5B revenue)",
    role: "Tech Team Lead (offshore)",
    period: "Sep 2019 – Feb 2023",
    description:
      "Led an offshore team decoupling and modernizing a C++/Oracle ERP into a new world of .NET Core microservices.",
    tech: [".NET Core microservices", "Blazor", "MongoDB", "Kafka", "C++", "Oracle"],
    sdlc: ["Azure DevOps Server", "Azure Pipelines", "Git", "Datadog", "ELK", "LaunchDarkly"],
  },
  {
    title: "Legacy ERP development (US enterprise, 2.2B revenue)",
    role: "Senior Software Developer (offshore)",
    period: "Mar 2018 – Sep 2019",
    description: "Developed on a legacy enterprise ERP built on Java.",
    tech: ["Java 7", "Spring"],
  },
];

export type Experiment = {
  title: string;
  period: string;
  summary: string;
  description: string[];
  tech: string[];
  links: { live: string; source: string };
};

export const experiments: Experiment[] = [
  {
    title: "Cineplexx quick check",
    period: "Dec 2026",
    summary: "Which movie showings in Skopje still have seats together?",
    description: [
      "A small page that checks the projections at Cineplexx Skopje. Pick a movie, the projection type (2D, 3D and so on), the dates and the size of your group. It reads the seat map of every matching showing and lists the free seats that are side by side, so there is no need to open each showing one by one.",
      "I built it quickly with Claude's help. It is a static page in plain JavaScript that only reads Cineplexx's public API. It never holds or books seats; a link takes you to Cineplexx for that. It is not affiliated with Cineplexx.",
    ],
    tech: ["JavaScript", "GitHub Pages", "Built with Claude"],
    links: {
      live: "https://gbajatov.github.io/cineplex-quick-check/",
      source: "https://github.com/gbajatov/cineplex-quick-check",
    },
  },
];
