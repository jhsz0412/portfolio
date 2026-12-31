import type { Project } from "./types.js"

export const projectIndustries = [
  { id: "government", label: "Government & Public Sector" },
  { id: "human-resources", label: "Human Resources & Corporate Management" },
  { id: "retail", label: "Retail & Sales" },
  { id: "education", label: "Education" },
] as const

export const projects = [
  {
    slug: "inventory-management-system",
    title: "Inventory Management System With Descriptive Analytics",
    description: "Real-time stock monitoring, requisitions, QR-based distribution tracking, and descriptive analytics for inventory operations.",
    industry: "government",
    category: "Enterprise Operations",
    type: "Web application",
    role: "System design and development",
    links: {
      live: "https://cgsd-centralwarehouse.pages.dev/",
      backendRepo: "https://github.com/jhsz0412/api_inventory",
      frontendRepo: "https://github.com/jhsz0412/ui_inventory",
    },
    images: [
      { src: "/inventory/login.jpg", title: "Sign-in screen", category: "Access", caption: "Entry screen for the inventory platform." },
      { src: "/inventory/warehouse-dashboard.jpg", title: "Warehouse dashboard", category: "Reporting", caption: "Stock activity and inventory analytics in one view." },
      { src: "/inventory/requisition-list.jpg", title: "Requisition list", category: "Operations", caption: "An overview of requisitions and their processing status." },
      { src: "/inventory/requisition.jpg", title: "Requisition workspace", category: "Operations", caption: "The interface for reviewing items in a requisition." },
      { src: "/inventory/stocks.jpg", title: "Stock register", category: "Operations", caption: "Stock records and their QR-based tracking interface." },
    ],
    tech: ["React", "C#", "ASP.NET Core", "RestAPI"],
    caseStudy: {
      overview: "The inventory platform combines stock monitoring, requisition processing, and item distribution with descriptive analytics. QR-based tracking connects inventory movement with delivery updates, while automated reports and visual analytics give operators a view of warehouse activity.",
      objectives: ["Track stock and item movement in one system.", "Give operators a view of requisition and delivery status."],
      users: ["Warehouse and inventory staff", "Staff processing requisitions and distributions"],
      businessChallenges: ["Keeping stock records, requisitions, and distribution updates aligned.", "Giving staff a way to see inventory activity across separate operational steps."],
      solution: "The application brings requisitions, stock monitoring, and distributions into one workflow. QR-based item tracking supports delivery updates, and automated reporting summarizes the activity.",
      features: [
        { title: "QR-based tracking", description: "Connects item identification with stock movement and delivery updates." },
        { title: "Descriptive analytics", description: "Summarizes stock activity in automated reports and visual dashboards." },
      ],
      modules: [
        { title: "Stock register", description: "Displays items and stock levels used in inventory operations." },
        { title: "Requisitions", description: "Organizes requests and their progress before item distribution." },
        { title: "Distribution and reporting", description: "Tracks movement and delivery updates that feed operational reporting." },
      ],
      workflows: [{ title: "Requisition to delivery", steps: ["Record a requisition", "Review stock and distribute items", "Track movement and delivery with QR codes", "Review the recorded activity in reports"] }],
      architecture: {
        description: "The React interface communicates with the ASP.NET Core application through a REST API.",
        layers: [
          { title: "React interface", description: "The inventory, requisition, and reporting screens." },
          { title: "REST API", description: "The boundary between those screens and the C# application." },
          { title: "Inventory application", description: "The ASP.NET Core layer supporting inventory operations and reporting." },
        ],
      },
      technology: {
        frontend: [{ title: "React", description: "Renders dashboards, stock views, and requisition screens." }],
        backend: [
          { title: "C# and ASP.NET Core", description: "Support the web application's backend operations." },
          { title: "REST API", description: "Connects the web screens to backend operations." },
        ],
      },
      contributions: ["Designed and built the inventory platform, including stock monitoring, requisition workflows, QR-based tracking, and reporting."],
      businessValue: ["Staff can follow requisitions and item movement in the same application.", "Visual summaries make stock activity easier to review."],
    },
  },
  {
    slug: "applicant-tracking-system",
    title: "Applicant Tracking System (ATS)",
    description: "A recruitment platform with an applicant portal, candidate pipelines, recruiter dashboards, and interview coordination.",
    industry: "human-resources",
    category: "Recruitment Platform",
    type: "Web application",
    role: "Frontend development",
    images: [
      { src: "/ats/landing.jpg", title: "Applicant landing page", category: "Applicant portal", caption: "The entry point for prospective applicants." },
      { src: "/ats/jobs.jpg", title: "Job listings", category: "Applicant portal", caption: "Search, filtering, and a job detail panel in the applicant portal." },
      { src: "/ats/login.jpg", title: "Sign-in screen", category: "Access", caption: "Access screen for the recruitment application." },
      { src: "/ats/dashboard.jpg", title: "Recruitment dashboard", category: "Recruiter workspace", caption: "An overview of recruitment activity and candidate pipeline status." },
    ],
    tech: ["React", "JavaScript", "C#", "ASP.NET Core", "RestAPI"],
    caseStudy: {
      overview: "This web-based recruitment platform covers candidate sourcing, tracking, and evaluation. It combines a responsive applicant portal with structured recruitment status pipelines, role-based recruiter dashboards, and interview coordination.",
      users: ["Job applicants", "Recruiters and hiring teams"],
      businessChallenges: ["Coordinating candidate status and evaluations as applications progress.", "Giving applicants and recruiters interfaces suited to their different tasks."],
      solution: "The applicant and recruiter interfaces support a shared recruitment process, from discovering openings to reviewing applications and coordinating interviews.",
      modules: [
        { title: "Applicant portal", description: "Presents job postings and supports the applicant-facing recruitment experience." },
        { title: "Candidate pipeline", description: "Organizes candidate screening, status, and recruiter evaluations." },
        { title: "Interview coordination", description: "Supports interview planning within the recruitment process." },
      ],
      workflows: [{ title: "Application to evaluation", steps: ["Browse a job posting", "Submit an application", "Screen and track the candidate", "Coordinate interviews and evaluation"] }],
      architecture: { description: "React and JavaScript are used for the web interface, with C#, ASP.NET Core, and a REST API in the published project stack." },
      technology: {
        frontend: [{ title: "React and JavaScript", description: "Build the responsive applicant and recruiter interfaces." }],
        backend: [{ title: "C#, ASP.NET Core, and REST API", description: "Provide the application's backend and its interface with the web frontend." }],
      },
      security: ["Recruiter dashboards are role-based."],
      contributions: ["Developed responsive interfaces for job postings, candidate screening, recruitment pipelines, and recruiter evaluations."],
      businessValue: ["Recruiters can review candidate status and evaluations within a structured pipeline.", "Applicants have a dedicated interface for exploring openings and applying."],
    },
  },
  {
    slug: "ballot-tracking-system",
    title: "Ballot Tracking System",
    description: "Real-time ballot distribution monitoring and automated election reporting across barangays during the 2025 elections.",
    industry: "government",
    category: "Government Systems",
    type: "Web application",
    role: "Application development",
    timeline: "2025 elections",
    images: [
      { src: "/ballot-tracking/dashboard.jpg", title: "Distribution dashboard", category: "Monitoring", caption: "A dashboard layout for tracking ballot distribution status." },
      { src: "/ballot-tracking/dispatch.jpg", title: "Dispatch workspace", category: "Operations", caption: "The form used to record ballot dispatch information." },
    ],
    tech: ["React", "JavaScript", "C#", "ASP.NET Core", "RestAPI"],
    caseStudy: {
      overview: "The platform tracked ballot distribution across barangays during the 2025 elections. It combines dispatch tracking, live status dashboards, and automated reports for administrative oversight.",
      users: ["Staff coordinating ballot distribution", "Administrators monitoring distribution status"],
      businessChallenges: ["Maintaining a current view of ballot distribution across multiple locations.", "Preparing reports while dispatches and status updates are in progress."],
      solution: "Dispatch tracking and a live dashboard give administrators visibility into distribution, while automated reporting summarizes the recorded activity.",
      modules: [
        { title: "Dispatch tracking", description: "Records dispatch information for ballot distribution." },
        { title: "Status dashboard", description: "Displays distribution updates for administrative monitoring." },
        { title: "Election reporting", description: "Generates reports from the tracked distribution activity." },
      ],
      workflows: [{ title: "Distribution monitoring", steps: ["Record a dispatch", "Track distribution status", "Review live updates", "Generate the distribution report"] }],
      architecture: { description: "The monitoring interface uses React and JavaScript, with C#, ASP.NET Core, and a REST API in the published backend stack." },
      technology: {
        frontend: [{ title: "React and JavaScript", description: "Render the status dashboard and dispatch interface." }],
        backend: [{ title: "C#, ASP.NET Core, and REST API", description: "Support the application backend and web interface." }],
      },
      contributions: ["Developed tracking modules, the live status dashboard, and automated report generation."],
      businessValue: ["Administrators can review dispatch progress and reporting from one platform."],
    },
  },
  {
    slug: "point-of-sale-system",
    title: "Point of Sale (POS) System",
    description: "A desktop POS system covering order entry, stock monitoring, payments, and daily sales reporting.",
    industry: "retail",
    category: "Point of Sale",
    type: "Desktop application",
    role: "System development",
    images: [
      { src: "/pos/dashboard.jpg", title: "Sales dashboard", category: "Reporting", caption: "The layout for sales summaries and transaction activity." },
      { src: "/pos/pos.jpg", title: "Checkout workspace", category: "Operations", caption: "The cashier interface for order entry and payments." },
    ],
    tech: ["C#", "Win Forms", ".NET", "ADO.NET", "ORM"],
    caseStudy: {
      overview: "The desktop POS system supports order entry, stock monitoring, payment processing, and financial reporting. It combines a cashier checkout interface, automated inventory updates, and sales summary views for daily business tracking.",
      users: ["Cashiers", "Staff monitoring stock and sales activity"],
      businessChallenges: ["Keeping inventory up to date as checkout transactions are processed.", "Giving staff a place to review daily sales summaries."],
      solution: "Orders and payments are handled in a single checkout interface. Inventory updates and sales summaries follow the recorded sales activity.",
      modules: [
        { title: "Checkout", description: "Supports cashier order entry and payment processing." },
        { title: "Stock monitoring", description: "Updates inventory as sales are processed." },
        { title: "Sales reporting", description: "Surfaces sales summaries and transaction activity." },
      ],
      workflows: [{ title: "Checkout to daily reporting", steps: ["Enter the order", "Process payment", "Update inventory", "Review sales activity"] }],
      architecture: {
        description: "The published stack combines a Windows Forms desktop interface, C# and .NET application code, and an ADO.NET and ORM data access layer.",
        layers: [
          { title: "Windows Forms interface", description: "Cashier and reporting views." },
          { title: "C# and .NET application", description: "Checkout, stock updates, and sales reporting." },
          { title: "Data access", description: "ADO.NET and object-relational mapping connect the application to its data." },
        ],
      },
      technology: {
        frontend: [{ title: "Windows Forms", description: "Provides the desktop checkout and reporting interfaces." }],
        backend: [{ title: "C# and .NET", description: "Run the desktop application and its business operations." }],
        database: [{ title: "ADO.NET and ORM", description: "Support data access for stock and sales operations." }],
      },
      contributions: ["Developed the checkout interface, inventory update triggers, and sales summary views."],
      businessValue: ["Cashiers can use the same interface for order entry and payment.", "Staff can monitor inventory and review daily sales activity."],
    },
  },
  {
    slug: "e-portfolio-platform",
    title: "E-Portfolio Platform",
    description: "A student portfolio for organizing on-the-job training records, lesson plans, and reflections.",
    industry: "education",
    category: "Education Platform",
    type: "Web application",
    role: "System design and development",
    images: [
      { src: "/eportfolio/img1.jpg", title: "Portfolio homepage", category: "Portfolio", caption: "The introductory layout of a student portfolio." },
      { src: "/eportfolio/img2.jpg", title: "Training artifacts", category: "Training records", caption: "A section for organizing lesson plans and other training documentation." },
    ],
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    caseStudy: {
      overview: "The E-Portfolio platform helps students organize, document, and showcase on-the-job training achievements. Its modules collect online session records, lesson plans, and daily reflections in a structured view of professional growth.",
      users: ["Students documenting their on-the-job training"],
      businessChallenges: ["Organizing training work and personal reflections in a consistent format.", "Giving students a single place to showcase their progress."],
      solution: "The portfolio organizes training artifacts into dedicated sections, letting students present work and reflections together.",
      modules: [
        { title: "Session records", description: "Organizes documentation from online sessions." },
        { title: "Lesson plans", description: "Collects instructional materials produced during training." },
        { title: "Daily reflections", description: "Gives students a place to document learning and progress." },
      ],
      workflows: [{ title: "Documenting training", steps: ["Record completed training activities", "Add lesson plans and daily reflections", "Present the work in a structured portfolio"] }],
      technology: {
        frontend: [{ title: "HTML, CSS, and JavaScript", description: "Structure, style, and support interactions in the student-facing pages." }],
        backend: [{ title: "PHP", description: "Provides the server-side part of the web application." }],
      },
      contributions: ["Designed and built the portfolio layout and modules for session records, lesson plans, and reflections."],
      businessValue: ["Students have a structured record of training work and professional development."],
    },
  },
  {
    slug: "human-resource-information-system",
    title: "Enterprise Human Resource Information System (HRIS)",
    description: "An enterprise HRIS extension for timekeeping, payroll, workforce management, biometric integration, and reporting.",
    industry: "human-resources",
    category: "HR Technology",
    type: "Enterprise web application",
    role: "Technical consulting and application customization",
    images: [
      { src: "/hris/login.jpg", title: "Sign-in screen", category: "Access", caption: "Entry screen for the workforce application." },
      { src: "/hris/timekeeping.jpg", title: "Timekeeping workspace", category: "Timekeeping", caption: "The attendance interface used to review time records." },
      { src: "/hris/timekeeping-sli.jpg", title: "Timekeeping dashboard", category: "Reporting", caption: "The dashboard layout for reviewing workforce activity." },
    ],
    tech: ["React", "C#", "ASP.NET Core", "RestAPI", "MS SQL"],
    caseStudy: {
      overview: "This work extended an existing enterprise HRIS for timekeeping, payroll, and workforce management. It included tailored React interfaces, biometric-device integration, and automated reporting for organization-specific HR workflows.",
      users: ["HR and payroll teams", "Staff reviewing timekeeping records"],
      businessChallenges: ["Connecting biometric devices to automated time tracking.", "Adapting an existing HRIS to timekeeping, payroll, and reporting requirements."],
      solution: "Tailored interfaces and biometric integrations connected timekeeping activity to HR workflows and automated reports.",
      modules: [
        { title: "Timekeeping", description: "Presents attendance records and supports the review of timekeeping activity." },
        { title: "Biometric integration", description: "Connects biometric devices with automated time tracking." },
        { title: "Payroll and reporting", description: "Supports tailored payroll workflows and synchronized report generation." },
      ],
      workflows: [{ title: "Timekeeping to reporting", steps: ["Capture a time entry using a biometric device", "Review synchronized attendance records", "Use timekeeping records in HR and payroll workflows", "Generate reports"] }],
      architecture: {
        description: "The published application stack combines a React interface, ASP.NET Core and REST services, and Microsoft SQL Server.",
        layers: [
          { title: "React interfaces", description: "Present timekeeping and workforce workflows." },
          { title: "ASP.NET Core and REST API", description: "Provide the application service layer." },
          { title: "Microsoft SQL Server", description: "The database technology in the HRIS stack." },
        ],
      },
      technology: {
        frontend: [{ title: "React", description: "Used for tailored interfaces within existing HR workflows." }],
        backend: [{ title: "C#, ASP.NET Core, and REST API", description: "Provide the application backend and REST interfaces." }],
        database: [{ title: "Microsoft SQL Server", description: "Provides relational data storage for the application." }],
      },
      challenges: [{ challenge: "Bring biometric time entries into the existing timekeeping process.", solution: "Configured and integrated biometric devices for automated time tracking and synchronized reporting." }],
      contributions: ["Extended an existing HRIS with tailored React interfaces, biometric integrations, and reporting workflows."],
      businessValue: ["Timekeeping activity can feed HR and payroll workflows and reports within the existing HRIS."],
    },
  },
] satisfies (Project & { industry: (typeof projectIndustries)[number]["id"] })[]

export function getProjectIndustry(industry: string) {
  return projectIndustries.find((entry) => entry.id === industry)?.label
}

const statusLabels = {
  "in-development": "In development",
  completed: "Completed",
  archived: "Archived",
}

const visibilityLabels = {
  public: "Public",
  private: "Private",
  confidential: "Confidential",
}

export function getProjectAvailability(project: Project) {
  return {
    status: project.status && statusLabels[project.status],
    visibility: project.visibility && visibilityLabels[project.visibility],
  }
}

export function getRelatedProjects(project: Project): Project[] {
  return projects
    .filter((candidate) => candidate.slug !== project.slug)
    .map((candidate) => ({
      project: candidate,
      sameIndustry: Number(candidate.industry === project.industry),
      sharedTech: candidate.tech.filter((tech) => project.tech.includes(tech)).length,
    }))
    .filter(({ sameIndustry, sharedTech }) => sameIndustry || sharedTech)
    .sort((a, b) => b.sameIndustry - a.sameIndustry || b.sharedTech - a.sharedTech)
    .slice(0, 3)
    .map((candidate) => candidate.project)
}
