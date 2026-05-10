export const portfolio = {
  name: "Anas Ahmad",
  title: "Senior Software Engineer",
  tagline:
    ".NET • React • Microservices • Azure — building scalable platforms that ship.",
  location: "Lahore, Pakistan",
  email: "ahmadanas4490@gmail.com",
  phone: "+92 314 4336331",
  linkedin: "https://www.linkedin.com/in/theanasahmad/",
  github: "https://github.com/anasahmad5550",
  profileImage: "/image.png",
  heroBackdrop:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop&q=80",
  bio: `Results-driven software engineer with 5+ years in technology, specializing in scalable web applications. Strong across C#, ASP.NET Core, Ruby on Rails, React, and microservices. Comfortable with JavaScript, TypeScript, Angular, SQL Server, and Azure—from architecture and delivery through production operations.`,
  experiences: [
    {
      role: "Senior Software Engineer",
      company: "Nuclieos",
      period: "Sep 2025 – Present",
      location: "Lahore, Pakistan",
      highlights: [
        "Built apps with C#, .NET 6, React, and microservices; migrated legacy systems to .NET 4.8, MVC, and Blazor with DI, repository pattern, and service-oriented structure.",
        "Integrated Azure OpenAI for intelligent search, recommendations, and chatbot assistance inside .NET applications.",
        "Used Cognitive Services and Blob Storage to process large-scale construction data for real-time insights.",
        "Led a team for a construction client, integrating Autodesk and Procore APIs—estimated ~20% faster delivery cycles.",
        "Worked with Azure App Services, Functions, Blob Storage, and Service Bus; targeted high availability deployments.",
        "Optimized SQL Server and IBM iSeries workloads (indexing, stored procedures)—significant query performance gains in production and QA pipelines.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Devsinc",
      period: "Jan 2024 – Sep 2025",
      location: "Remote",
      highlights: [
        "Set up CI/CD in Azure DevOps, reducing deployment time substantially and smoothing releases.",
        "Introduced Agile practices, reviews, and testing discipline; paired Serilog with SEQ for richer observability.",
        "Mentored 5+ junior developers.",
        "Collaborated with analysts to translate requirements into actionable delivery plans.",
        "Designed and built an OCR product in Python from scratch—including ERD and Lucidchart documentation—with microservices for independent workloads.",
        "Built .NET 8 ingestion and worker services integrated with Redis and MinIO.",
        "Delivered integrations with SignalR, WebRTC, and collaboration tooling (Copilot, Fellow).",
      ],
    },
    {
      role: "Software Engineer",
      company: "Devsinc",
      period: "Nov 2021 – Dec 2023",
      location: "Lahore, Pakistan",
      highlights: [
        "Angular 2–13 + TypeScript frontends with Angular Material.",
        "ASP.NET MVC (Razor), Web APIs, jQuery/AJAX/Bootstrap stacks; SQL Server and Azure.",
        "Real-time audio, video, and text chat features with RabbitMQ and related services.",
        "Delivered 5+ cross-functional projects on schedule.",
        ".NET 6 payment and billing application with Angular 13 + Material.",
        "Designed SQL Server schemas from scratch including ERD and performance tuning.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Engin Technologies",
      period: "Aug 2021 – Oct 2021",
      location: "Lahore, Pakistan",
      highlights: [
        "Owned data migration work with large performance uplift.",
        "Improved efficiency, extensibility, and testability across the codebase.",
        "Integrated Stripe for real-time and scheduled billing; standardized API tooling with Swagger and Postman.",
      ],
    },
  ],
  skillGroups: [
    {
      title: "Languages",
      items: ["C#", "SQL (T-SQL)", "JavaScript", "TypeScript", "HTML5", "CSS3"],
    },
    {
      title: "Frameworks",
      items: [
        ".NET 8 / 6",
        "ASP.NET Core",
        "MVC & Web API",
        "Entity Framework Core",
        "Blazor",
        "SignalR",
        "React",
        "Angular",
      ],
    },
    {
      title: "Architecture",
      items: [
        "Microservices",
        "Clean architecture",
        "Repository pattern",
        "Dependency injection",
        "xUnit / NUnit",
      ],
    },
    {
      title: "Cloud & DevOps",
      items: ["Azure", "AWS", "Docker", "Kubernetes", "GitHub Actions", "Azure DevOps"],
    },
    {
      title: "Data & tooling",
      items: [
        "SQL Server",
        "PostgreSQL",
        "Redis",
        "Visual Studio",
        "VS Code",
        "Git",
        "Jira",
      ],
    },
  ],
  education: [
    {
      degree: "BS Information Technology (BS-IT)",
      school: "PUCIT — Punjab University College of Information Technology",
      period: "2017 – 2021",
      location: "Lahore, Pakistan",
    },
  ],
  projects: [
    {
      name: "Sodexo US",
      summary:
        "Global operations platform: .NET 8 microservices backend, RabbitMQ, SignalR, Angular frontend, Azure and SQL Server.",
      image:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&h=600&fit=crop&q=80",
    },
    {
      name: "Engage2Excel",
      summary:
        "Career experience suite—recruitment to recognition. ASP.NET Core, Blazor, MVC, Web APIs, Angular, SQL Server, Azure.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=600&fit=crop&q=80",
    },
    {
      name: "Biomark",
      summary:
        "Lab management flows: physician orders, patient tests, rider dispatch—all coordinated through dedicated apps.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&h=600&fit=crop&q=80",
    },
    {
      name: "Bazar",
      summary:
        "US e-commerce: sellers launch stores and share links; buyers purchase seamlessly—React frontend, .NET Core 6, SQL Server, Azure.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&h=600&fit=crop&q=80",
    },
  ],
} as const;
