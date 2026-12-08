/**
 * Single source of truth for site content.
 * Every claim here must trace to the resume (public/Hamza_Siddiqui_Resume.pdf), a file or the
 * commit history of a linked repository, or a public credential page. Do not add metrics that
 * are not in those sources.
 */
import type { ImageMetadata } from 'astro';
import type { DiagramSpec } from '../components/diagrams/types';
import { ecommerceDiagram, meditrackDiagram, liveopsDiagram } from './diagrams';

import dematicLogo from '../assets/logos/dematic.png';
import ecomtentLogo from '../assets/logos/ecomtent.png';
import saaBadge from '../assets/badges/saa.png';
import ccpBadge from '../assets/badges/ccp.png';
import simulearnBadge from '../assets/badges/simulearn.png';
import academyBadge from '../assets/badges/academy.png';
import ecommerceShot from '../assets/projects/ecommerce-architecture.png';
import ecommerceCard from '../assets/projects/ecommerce-card.png';
import meditrackShot from '../assets/projects/meditrack-signin.jpg';

export const profile = {
  name: 'Hamza Ahmed Siddiqui',
  shortName: 'Hamza Siddiqui',
  role: 'Cloud & DevOps Engineer',
  intro:
    'I automate AWS infrastructure with Terraform and CI/CD, and troubleshoot the applications that run on it. 3+ years across software engineering, cloud infrastructure and automation.',
  summary:
    'AWS Certified with 3+ years across software engineering, cloud infrastructure and automation in enterprise and supply chain technology. I work with Terraform, Docker, GitHub Actions and serverless AWS, and much of my work is troubleshooting: reading logs, tracing failures to a root cause and documenting the fix.',
  location: 'Mississauga, Ontario',
  availability: 'Open to cloud and DevOps roles in Canada',
  email: 'hamzahmedsiddiqui@outlook.com',
  resume: 'Hamza_Siddiqui_Resume.pdf',
  links: {
    github: 'https://github.com/HamzaSid020',
    linkedin: 'https://www.linkedin.com/in/hamzahmedsiddiqui/',
  },
} as const;

/** Hero metrics. Sources: resume summary, resume certifications, aws-ecommerce-analytics Terraform. */
export const heroMetrics = [
  { value: '3+ years', label: 'in software engineering, cloud and automation' },
  { value: '3 AWS', label: 'certifications, including Solutions Architect – Associate' },
  { value: '47', label: 'AWS resources defined in Terraform for one platform' },
  { value: '< 10 min', label: 'to deploy that platform from a single command' },
];

export interface Highlight {
  icon: string;
  title: string;
  body: string;
  source: string;
}

/** Career highlights: each one restates resume bullets, grouped by theme. */
export const highlights: Highlight[] = [
  {
    icon: 'simple-icons:terraform',
    title: 'Infrastructure as code and CI/CD',
    body: 'Reusable Terraform configurations for AWS provisioning, and GitHub Actions pipelines for application builds and deployments.',
    source: 'Opentech Solutions, 2025 to present',
  },
  {
    icon: 'simple-icons:amazonwebservices',
    title: 'AWS data workflows',
    body: 'Integration workflows connecting AWS Glue, Athena, S3 and DynamoDB, written in Node.js and TypeScript and provisioned with Terraform.',
    source: 'Ecomtent, 2025',
  },
  {
    icon: 'lucide:scan-search',
    title: 'Troubleshooting to root cause',
    body: 'Diagnosing infrastructure, application and pipeline failures from system logs, configuration and service integrations, then documenting the fix.',
    source: 'Every role since 2022',
  },
  {
    icon: 'lucide:git-merge',
    title: 'Enterprise integration',
    body: 'REST API and ETL integrations for the Central Technology Hub, SQL Server and PostgreSQL query tuning, and the move from Mercurial to Git.',
    source: 'Dematic, 2022 to 2023',
  },
];

/* ---------------------------------------------------------------- Experience */

export interface Role {
  title: string;
  org: string;
  place?: string;
  start: string;
  end: string;
  startISO: string;
  endISO?: string;
  /** Official mark from the employer's own website. Omit when it cannot be verified. */
  logo?: ImageMetadata;
  /** Shown on the card: the bullets most relevant to cloud, DevOps and support roles. */
  highlights: string[];
  /** Behind "Show more". */
  more: string[];
  tags: string[];
}

export const experience: Role[] = [
  {
    title: 'Cloud Engineering / DevOps Projects',
    org: 'Opentech Solutions',
    start: 'Jan 2025',
    end: 'Present',
    startISO: '2025-01',
    highlights: [
      'Automated cloud infrastructure provisioning with reusable Terraform configurations, improving deployment consistency and reducing manual configuration.',
      'Implemented CI/CD pipelines with GitHub Actions to streamline application builds and deployments.',
      'Diagnosed and resolved infrastructure and application failures by analyzing system logs, configurations and service integrations.',
    ],
    more: [
      'Configured and managed AWS resources to support application deployment, infrastructure provisioning and environment requirements.',
      'Wrote reusable automation scripts to cut repetitive infrastructure configuration work and improve operational efficiency.',
      'Worked with cross-functional engineering teams across concurrent cloud projects, translating requirements into infrastructure and automation.',
      'Created and maintained infrastructure documentation for repeatable deployments, troubleshooting and operational consistency.',
    ],
    tags: ['AWS', 'Terraform', 'GitHub Actions', 'CI/CD', 'Troubleshooting'],
  },
  {
    title: 'Cloud Developer',
    org: 'Ecomtent',
    place: 'Toronto, Canada',
    start: 'Jan 2025',
    end: 'Mar 2025',
    startISO: '2025-01',
    endISO: '2025-03',
    logo: ecomtentLogo,
    highlights: [
      'Developed AWS cloud integration workflows with Node.js, TypeScript and Terraform for automated data ingestion and processing.',
      'Integrated AWS Glue, Amazon Athena, Amazon S3 and DynamoDB for cloud-based data processing and downstream analytics.',
      'Investigated cloud data pipeline failures and processing bottlenecks through application debugging and integration troubleshooting.',
    ],
    more: [
      'Wrote reusable TypeScript automation scripts for serverless workflows, reducing reliance on manual execution.',
      'Supported infrastructure provisioning through Terraform, improving consistency across application environments.',
      'Supported CI/CD workflows and deployment troubleshooting to improve cloud application delivery.',
    ],
    tags: ['AWS Glue', 'Athena', 'S3', 'DynamoDB', 'TypeScript', 'Node.js', 'Terraform'],
  },
  {
    title: 'Software Engineer',
    org: 'Chemical 101',
    place: 'Toronto, Canada',
    start: 'Oct 2023',
    end: 'Jan 2024',
    startISO: '2023-10',
    endISO: '2024-01',
    highlights: [
      'Engineered automated data extraction workflows in JavaScript and Node.js to collect structured research information from external sources.',
      'Investigated and resolved data extraction and processing failures through systematic debugging.',
    ],
    more: [
      'Implemented browser automation and proxy-based integrations to make data collection repeatable.',
      'Structured and transformed collected datasets for downstream research and analytics workflows.',
    ],
    tags: ['JavaScript', 'Node.js', 'Browser automation', 'Data pipelines'],
  },
  {
    title: 'Software Engineer',
    org: 'Dematic',
    place: 'Manchester, UK',
    start: 'Jan 2022',
    end: 'Aug 2023',
    startISO: '2022-01',
    endISO: '2023-08',
    logo: dematicLogo,
    highlights: [
      'Contributed to the Central Technology Hub initiative, integrating legacy enterprise applications and centralized business systems in the supply chain technology sector.',
      'Developed REST API and ETL-based integrations for data exchange across enterprise applications.',
      'Troubleshot enterprise application and data integration issues by analyzing database queries, application logic and service interfaces.',
    ],
    more: [
      'Engineered and optimized complex SQL in SQL Server and PostgreSQL using indexing, schema improvements and query tuning.',
      'Supported modernization of legacy software toward a service-oriented architecture, improving maintainability and system integration.',
      'Contributed to the migration from Mercurial to Git, supporting standardized source control and collaborative development.',
      'Collaborated with cross-functional engineering teams to deliver enterprise software enhancements and resolve technical issues.',
    ],
    tags: ['REST APIs', 'ETL', 'SQL Server', 'PostgreSQL', 'Git'],
  },
];

/* ------------------------------------------------------------------- Toolkit */

/**
 * work: used in a professional role (resume experience bullets).
 * project: used in a linked project (repository or project bullets on the resume).
 * familiar: listed in the resume skills section without a role or project that shows it.
 */
export type Level = 'work' | 'project' | 'familiar';

export const levelLabels: Record<Level, { label: string }> = {
  work: { label: 'Used at work' },
  project: { label: 'Used in projects' },
  familiar: { label: 'Working knowledge' },
};

export interface Tool {
  name: string;
  icon: string;
  level: Level;
}

export interface ToolGroup {
  title: string;
  tools: Tool[];
}

export const toolkit: ToolGroup[] = [
  {
    title: 'AWS and Azure',
    tools: [
      { name: 'Amazon S3', icon: 'simple-icons:amazons3', level: 'work' },
      { name: 'DynamoDB', icon: 'simple-icons:amazondynamodb', level: 'work' },
      { name: 'AWS Glue', icon: 'lucide:workflow', level: 'work' },
      { name: 'Amazon Athena', icon: 'lucide:search-code', level: 'work' },
      { name: 'AWS Lambda', icon: 'simple-icons:awslambda', level: 'project' },
      { name: 'API Gateway', icon: 'simple-icons:amazonapigateway', level: 'project' },
      { name: 'Cognito', icon: 'simple-icons:amazoncognito', level: 'project' },
      { name: 'CloudWatch', icon: 'simple-icons:amazoncloudwatch', level: 'project' },
      { name: 'IAM', icon: 'simple-icons:amazoniam', level: 'project' },
      { name: 'Microsoft Azure', icon: 'simple-icons:microsoftazure', level: 'project' },
      { name: 'EC2', icon: 'simple-icons:amazonec2', level: 'familiar' },
      { name: 'VPC', icon: 'lucide:network', level: 'familiar' },
      { name: 'EKS', icon: 'simple-icons:amazoneks', level: 'familiar' },
      { name: 'ECS', icon: 'simple-icons:amazonecs', level: 'familiar' },
      { name: 'RDS', icon: 'simple-icons:amazonrds', level: 'familiar' },
      { name: 'Route 53', icon: 'simple-icons:amazonroute53', level: 'familiar' },
    ],
  },
  {
    title: 'Infrastructure, containers and CI/CD',
    tools: [
      { name: 'Terraform', icon: 'simple-icons:terraform', level: 'work' },
      { name: 'GitHub Actions', icon: 'simple-icons:githubactions', level: 'work' },
      { name: 'Git', icon: 'simple-icons:git', level: 'work' },
      { name: 'Docker', icon: 'simple-icons:docker', level: 'project' },
      { name: 'Kubernetes', icon: 'simple-icons:kubernetes', level: 'project' },
      { name: 'Ansible', icon: 'simple-icons:ansible', level: 'familiar' },
      { name: 'Helm', icon: 'simple-icons:helm', level: 'familiar' },
      { name: 'CloudFormation', icon: 'lucide:layers', level: 'familiar' },
      { name: 'Jenkins', icon: 'simple-icons:jenkins', level: 'familiar' },
    ],
  },
  {
    title: 'Languages and scripting',
    tools: [
      { name: 'TypeScript', icon: 'simple-icons:typescript', level: 'work' },
      { name: 'JavaScript', icon: 'simple-icons:javascript', level: 'work' },
      { name: 'Node.js', icon: 'simple-icons:nodedotjs', level: 'work' },
      { name: 'SQL', icon: 'lucide:database', level: 'work' },
      { name: 'Python', icon: 'simple-icons:python', level: 'project' },
      { name: 'PowerShell', icon: 'lucide:terminal', level: 'project' },
      { name: 'Bash', icon: 'simple-icons:gnubash', level: 'familiar' },
    ],
  },
  {
    title: 'Data',
    tools: [
      { name: 'SQL Server', icon: 'simple-icons:microsoftsqlserver', level: 'work' },
      { name: 'PostgreSQL', icon: 'simple-icons:postgresql', level: 'work' },
      { name: 'ETL and data pipelines', icon: 'lucide:git-fork', level: 'work' },
      { name: 'Query optimization', icon: 'lucide:gauge', level: 'work' },
      { name: 'Firebase', icon: 'simple-icons:firebase', level: 'project' },
    ],
  },
  {
    title: 'Security and observability',
    tools: [
      { name: 'Root cause analysis', icon: 'lucide:scan-search', level: 'work' },
      { name: 'Least-privilege IAM', icon: 'lucide:shield-check', level: 'project' },
      { name: 'JWT authentication', icon: 'simple-icons:jsonwebtokens', level: 'project' },
      { name: 'CloudWatch alarms', icon: 'lucide:siren', level: 'project' },
      { name: 'Secrets Manager', icon: 'simple-icons:awssecretsmanager', level: 'familiar' },
      { name: 'RBAC', icon: 'lucide:users-round', level: 'familiar' },
      { name: 'Prometheus', icon: 'simple-icons:prometheus', level: 'familiar' },
      { name: 'Grafana', icon: 'simple-icons:grafana', level: 'familiar' },
      { name: 'Vulnerability scanning', icon: 'lucide:scan-line', level: 'familiar' },
    ],
  },
  {
    title: 'Linux and networking',
    tools: [
      { name: 'REST APIs', icon: 'lucide:plug', level: 'work' },
      { name: 'HTTP/HTTPS', icon: 'lucide:globe', level: 'work' },
      { name: 'Linux', icon: 'simple-icons:linux', level: 'familiar' },
      { name: 'Ubuntu', icon: 'simple-icons:ubuntu', level: 'familiar' },
      { name: 'TCP/IP and DNS', icon: 'lucide:waypoints', level: 'familiar' },
      { name: 'SSH', icon: 'lucide:key-round', level: 'familiar' },
      { name: 'Load balancing', icon: 'lucide:split', level: 'familiar' },
      { name: 'Subnets, security groups', icon: 'lucide:shield', level: 'familiar' },
    ],
  },
];

/* ------------------------------------------------------------------ Projects */

export interface CaseSection {
  heading: 'Problem' | 'Architecture' | 'Implementation' | 'Automation' | 'Security' | 'Outcomes';
  body?: string;
  points?: string[];
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  /** One or two sentences for the card. */
  teaser: string;
  summary: string;
  status: { label: string; tone: 'live' | 'concept' };
  team?: string;
  metrics: { value: string; label: string }[];
  tech: string[];
  repo?: string;
  links: { label: string; href: string; icon: string }[];
  visual:
    | { kind: 'image'; src: ImageMetadata; card?: ImageMetadata; alt: string; caption: string; /** Full content width on the case page. */ wide?: boolean }
    | { kind: 'diagram' };
  diagram: DiagramSpec;
  /** Only for team projects: what the commit history shows I built, and what the team built. */
  contribution?: { mine: string[]; team: string[]; evidence: string };
  sections: CaseSection[];
}

export const projects: Project[] = [
  {
    slug: 'ecommerce-analytics',
    title: 'E-Commerce Analytics Platform',
    kind: 'AWS serverless, Terraform',
    teaser:
      'A serverless store backend on AWS with authenticated orders and analytics storage, defined end to end in Terraform so the whole environment can be created, tested and destroyed from the command line.',
    summary:
      'A serverless e-commerce backend on AWS (public product catalogue, authenticated orders and order analytics storage), defined end to end in Terraform so the whole environment can be created, tested and destroyed from the command line.',
    status: { label: 'Built and tested, torn down after testing', tone: 'live' },
    metrics: [
      { value: '47', label: 'AWS resources' },
      { value: '5', label: 'Lambda functions' },
      { value: '< 10 min', label: 'full deploy' },
    ],
    tech: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'S3', 'SNS', 'CloudWatch', 'Terraform', 'Python', 'PowerShell'],
    repo: 'https://github.com/HamzaSid020/aws-ecommerce-analytics',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/HamzaSid020/aws-ecommerce-analytics', icon: 'simple-icons:github' }],
    visual: {
      kind: 'image',
      src: ecommerceShot,
      card: ecommerceCard,
      wide: true,
      alt: 'Architecture drawing from the repository: API Gateway, Cognito authentication, five Lambda functions, DynamoDB tables, S3 buckets, SNS topics, CloudWatch monitoring and Terraform.',
      caption: 'Architecture drawing from the repository',
    },
    diagram: ecommerceDiagram,
    sections: [
      {
        heading: 'Problem',
        body: 'Build the backend for an online store without managing servers, keep order endpoints private to signed-in customers, and make the environment reproducible: anyone with AWS credentials should be able to stand it up and tear it down without clicking through the console.',
      },
      {
        heading: 'Architecture',
        points: [
          'API Gateway REST API with three routes: GET /products is public; GET and POST /orders sit behind a Cognito user pool authorizer.',
          'Five Python Lambda functions (get-products, get-orders, order-processor, order-worker, analytics-processor), each wired to only the tables it needs through environment variables.',
          'Four on-demand DynamoDB tables: products, orders, inventory and analytics.',
          'S3 data lake bucket with a lifecycle policy (Standard-IA at 30 days, Glacier at 60, expiry at 365) plus a user-content bucket.',
          'SNS topics for order notifications and operational alerts.',
        ],
      },
      {
        heading: 'Implementation',
        body: '47 AWS resources split across Terraform files by concern (api-gateway, cognito, dynamodb, lambda, notifications, s3), with variables for region, environment and project name so the same code produces isolated environments.',
      },
      {
        heading: 'Automation',
        points: [
          'One deploy script packages all five Lambda functions with their dependencies, applies Terraform, seeds sample products and creates a test user.',
          'An end-to-end test script signs in through Cognito to get a JWT, calls the public and protected endpoints, then checks DynamoDB data and CloudWatch logs.',
          'A cleanup command destroys every resource so nothing is left running after a test.',
        ],
      },
      {
        heading: 'Security',
        points: [
          'Order routes require a valid Cognito JWT; only the product catalogue is anonymous.',
          'The Lambda IAM policy is scoped to the four table ARNs and a single SNS topic rather than wildcard resources.',
          'Server-side encryption and versioning on the data lake and Terraform state buckets; public access blocked on the state bucket.',
          'Point-in-time recovery enabled on the orders table.',
          'A CloudWatch alarm sends an email alert through SNS when order-processor errors exceed five in two consecutive five-minute periods.',
        ],
      },
      {
        heading: 'Outcomes',
        points: [
          '47 AWS resources, 5 Lambda functions and 4 DynamoDB tables managed as code.',
          'A complete environment deploys in under 10 minutes from a single command.',
          'Sized to run inside the AWS Free Tier for testing and destroyed afterwards.',
        ],
      },
    ],
  },
  {
    slug: 'meditrack',
    title: 'MediTrack',
    kind: 'Microservices on Kubernetes, team capstone',
    teaser:
      'A medication tracking platform for patients and caretakers, built as a five-person Seneca capstone. I was a back-end developer and wrote most of the services and the API gateway.',
    summary:
      'A medication management platform where patients track doses and reminders and caretakers can follow along. Built as a five-person Seneca capstone: containerized microservices deployed to Azure Kubernetes Service through GitHub Actions.',
    status: { label: 'Completed capstone, April 2025', tone: 'live' },
    team: 'Team of 5. My role: back-end developer (core logic and API)',
    metrics: [
      { value: '7', label: 'container images' },
      { value: '5 of 6', label: 'services mainly mine' },
      { value: '2', label: 'GitHub Actions workflows' },
    ],
    tech: ['Node.js', 'Express', 'Python', 'React', 'Docker', 'Kubernetes (AKS)', 'Azure Container Registry', 'Terraform', 'GitHub Actions', 'Firebase'],
    repo: 'https://github.com/Maverics-Seneca/Capstone-Project',
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/Maverics-Seneca/Capstone-Project', icon: 'simple-icons:github' },
      { label: 'Demo video', href: 'https://www.youtube.com/watch?v=dkDvUmeWc_s', icon: 'lucide:play' },
      { label: 'Presentation', href: 'https://www.youtube.com/watch?v=Yfp7UqUJ9O4', icon: 'lucide:presentation' },
    ],
    visual: {
      kind: 'image',
      src: meditrackShot,
      alt: 'MediTrack sign-in screen with the Medi-Track logo, an email and password form, and links to sign up or sign in as a caretaker.',
      caption: 'Sign-in screen, from the recorded demo',
    },
    diagram: meditrackDiagram,
    contribution: {
      evidence:
        'Based on commit history in the Maverics-Seneca repositories and the role split in the team presentation, where my role is listed as back-end developer (core logic and API).',
      mine: [
        'Auth service: sign-up, sign-in, password reset and cookie-based sessions (37 of 38 commits).',
        'Medication, caretaker and reminder services: medication history, caretaker access, reminders with edit and delete, and refill alerts.',
        'Express middleware, the API gateway that verifies JWTs and routes to the services (41 of 46 commits).',
        'Docker Compose setup that runs the whole stack locally, and the move to one repository per service.',
        'Front-end features for caretakers, medication lists, settings, refill alert analytics and admin activity logs.',
      ],
      team: [
        'Terraform for the Azure infrastructure, led by the team’s cloud developer (I contributed 5 commits).',
        'The GitHub Actions build and deploy workflows and the Kubernetes manifests.',
        'Most of the React interface and the scraper service.',
      ],
    },
    sections: [
      {
        heading: 'Problem',
        body: 'People on several medications, and the family members who help them, need one place to record prescriptions, get dose reminders and share access, without passing around spreadsheets or paper lists.',
      },
      {
        heading: 'Architecture',
        points: [
          'A React front end behind a Kubernetes LoadBalancer service: the only component exposed publicly.',
          'An Express middleware layer acting as the API gateway and verifying JWTs before routing to services.',
          'Five backend services (auth, medication, caretaker, reminder and scraper) running as separate Deployments with internal ClusterIP services.',
          'Firebase Authentication and Firestore for identity and application data.',
        ],
      },
      {
        heading: 'Implementation',
        body: 'Each component has its own Dockerfile. Docker Compose runs the full stack on a shared network for local development, and Kubernetes manifests define a Deployment and Service per component in a dedicated namespace.',
      },
      {
        heading: 'Automation',
        points: [
          '"Build and Push to ACR" workflow: on every push to main, builds all seven images and pushes them to Azure Container Registry.',
          '"Deploy to AKS" workflow: runs after a successful build, creates the namespace if needed, refreshes Kubernetes secrets, applies the manifests and waits for the load balancer IP.',
          'Terraform for the Azure infrastructure, alongside the CI/CD pipelines.',
        ],
      },
      {
        heading: 'Security',
        points: [
          'Credentials (JWT secret, Firebase service account, email API key) live in GitHub encrypted secrets and are injected as Kubernetes Secrets at deploy time, never baked into images.',
          'Only the front end has a public endpoint; every backend service is cluster-internal.',
          'JWT verification in the middleware, and per-service CORS origins.',
        ],
      },
      {
        heading: 'Outcomes',
        points: [
          'A push to main rebuilds and redeploys the whole platform to AKS without manual steps.',
          'Consistent containers from a laptop (Compose) to the cluster (AKS).',
          'Delivered and demonstrated as the team capstone; recordings are linked above.',
        ],
      },
    ],
  },
  {
    slug: 'liveops',
    title: 'LiveOps Dashboard',
    kind: 'Monitoring and reporting concept',
    teaser:
      'A design concept for operational reporting: application metrics, alerts and scheduled reports in one view for support and operations teams. Not built or deployed yet.',
    summary:
      'A design concept for operational reporting: bringing application metrics, alerts and scheduled reports into one view so support and operations teams can see how an application is performing without digging through consoles.',
    status: { label: 'Concept, not built', tone: 'concept' },
    metrics: [],
    tech: ['AWS data services', 'Cloud monitoring', 'Alerting', 'Dashboards'],
    links: [],
    visual: { kind: 'diagram' },
    diagram: liveopsDiagram,
    sections: [
      {
        heading: 'Problem',
        body: 'Operational signals for an application are often spread across logs, metrics and ad-hoc queries. Support teams need one place that shows current health, raises alerts and produces regular reports.',
      },
      {
        heading: 'Architecture',
        body: 'Application metrics and logs flow into cloud monitoring, which raises alerts and feeds AWS data services. Those services back an operational dashboard and automated reports.',
      },
      {
        heading: 'Implementation',
        body: 'This is a concept and reporting workflow, not a deployed system, and there is no public repository. It is included because it is listed on my resume, and it is labelled honestly here.',
      },
      {
        heading: 'Automation',
        body: 'Explored automated alerting and automated reporting so routine status updates do not depend on someone running queries by hand.',
      },
      {
        heading: 'Security',
        body: 'Not specified in the concept yet. Access control for monitoring data would need to be designed before any build.',
      },
      {
        heading: 'Outcomes',
        body: 'A defined set of operational metrics, alerting rules and report flows to build from. No production metrics are claimed.',
      },
    ],
  },
];

/* ------------------------------------------------------------ Certifications */

export interface Certification {
  /** Exact title as shown on the credential page (or the resume, where no page is linked). */
  name: string;
  code?: string;
  issuer: string;
  status: string;
  badge?: ImageMetadata;
  verify?: string;
}

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    code: 'SAA-C03',
    issuer: 'Amazon Web Services',
    status: 'Valid through May 2029',
    badge: saaBadge,
    verify: 'https://www.credly.com/badges/fb1f4e97-91ff-4c94-abb4-361eaed54591',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'Valid through September 2027',
    badge: ccpBadge,
    verify: 'https://www.credly.com/badges/073eace6-cf03-4814-86ed-96c3c0fe1a50',
  },
  {
    name: 'AWS Certified: Agentic AI Foundations',
    issuer: 'Amazon Web Services',
    status: 'Issued April 2026',
  },
];

export interface TrainingBadge {
  name: string;
  issuer: string;
  badge?: ImageMetadata;
  href?: string;
}

export const training: TrainingBadge[] = [
  {
    name: 'AWS SimuLearn: Solutions Architect',
    issuer: 'AWS Training and Certification, training badge',
    badge: simulearnBadge,
    href: 'https://www.credly.com/badges/c3e6c4f3-d465-4e33-b6c9-60cd58c6ac42',
  },
  {
    name: 'AWS Academy Graduate: Cloud Foundations',
    issuer: 'AWS Academy, training badge',
    badge: academyBadge,
    href: 'https://www.credly.com/badges/f7513856-17e3-4d40-b133-4314596dfa02',
  },
  { name: 'CCNA Routing and Switching', issuer: 'Cisco Networking Academy, course', href: 'https://shorturl.at/novxF' },
  {
    name: 'Introduction to GraphQL and Apollo Server',
    issuer: 'CodeSignal, course',
    href: 'https://codesignal.com/learn/certificates/cmbxaoqqa00gcjr04unt8z15k/courses/753',
  },
];

/* ------------------------------------------------------------ Engineering lab */

export interface LabEntry {
  title: string;
  kind: 'Article' | 'Demo';
  /** ISO date of publication. Only add entries that are published and finished. */
  date: string;
  summary: string;
  href: string;
}

/** Empty until something is published. The section shows an honest empty state. */
export const lab: LabEntry[] = [];

/* ----------------------------------------------------------- About, education */

export const about = [
  'I started in robotics engineering at the University of Essex, moved into enterprise software at Dematic in Manchester, and then retrained in Canada through graduate certificates in computer applications development (Conestoga) and cloud architecture and administration (Seneca).',
  'Today my work sits between infrastructure and the applications running on it: provisioning AWS resources with reusable Terraform, wiring CI/CD with GitHub Actions, and diagnosing failures across logs, configuration and service integrations. That mix of building and troubleshooting is why I am looking at cloud, DevOps, SRE and support roles.',
];

export const education = [
  { credential: 'Graduate Certificate, Cloud Architecture and Administration', school: 'Seneca College', place: 'Toronto, Canada', year: '2025' },
  { credential: 'Graduate Certificate, Computer Applications Development', school: 'Conestoga College', place: 'Ontario, Canada', year: '2024' },
  { credential: 'Bachelor of Engineering, Robotic Engineering', school: 'University of Essex', place: 'United Kingdom', year: '2021' },
];

/** Hash targets on the home page. Header prefixes them with the base URL. */
export const nav = [
  { hash: 'projects', label: 'Projects' },
  { hash: 'experience', label: 'Experience' },
  { hash: 'toolkit', label: 'Toolkit' },
  { hash: 'certifications', label: 'Certifications' },
  { hash: 'about', label: 'About' },
  { hash: 'contact', label: 'Contact' },
];
